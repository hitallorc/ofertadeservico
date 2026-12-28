// js/chat.js
import { supabase, isSupabaseConfigured } from './config.js';
import { logEvent } from './db.js';

export async function getOrCreateChat({ listingId, ownerId, interestedId }) {
    if (!isSupabaseConfigured()) {
        return { error: { message: 'Supabase não configurado em js/config.js.' } };
    }

    const { data: existing, error: findError } = await supabase
        .from('chats')
        .select(`
            *,
            listing:listing_id (id, title, type, price),
            owner:owner_id (id, display_name, avatar_url, rating_avg),
            interested:interested_id (id, display_name, avatar_url, rating_avg)
        `)
        .eq('listing_id', listingId)
        .eq('owner_id', ownerId)
        .eq('interested_id', interestedId)
        .maybeSingle();

    if (findError) return { data: null, error: findError };
    if (existing) return { data: existing, error: null };

    const { data: created, error: insertError } = await supabase
        .from('chats')
        .insert([{
            listing_id: listingId,
            owner_id: ownerId,
            interested_id: interestedId
        }])
        .select(`
            *,
            listing:listing_id (id, title, type, price),
            owner:owner_id (id, display_name, avatar_url, rating_avg),
            interested:interested_id (id, display_name, avatar_url, rating_avg)
        `)
        .single();

    return { data: created, error: insertError };
}

export async function fetchMyChats(userId) {
    if (!isSupabaseConfigured() || !userId) return { data: [], error: null };

    const { data, error } = await supabase
        .from('chats')
        .select(`
            *,
            listing:listing_id (id, title, type, price),
            owner:owner_id (id, display_name, avatar_url, rating_avg),
            interested:interested_id (id, display_name, avatar_url, rating_avg)
        `)
        .or(`owner_id.eq.${userId},interested_id.eq.${userId}`)
        .order('updated_at', { ascending: false });

    return { data: data || [], error };
}

export async function fetchMessages(chatId) {
    if (!isSupabaseConfigured() || !chatId) return { data: [], error: null };

    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', chatId)
        .order('created_at', { ascending: true });

    return { data: data || [], error };
}

export async function sendMessage({ chatId, senderId, content }) {
    if (!isSupabaseConfigured()) return { error: { message: 'Supabase não configurado.' } };

    const { data, error } = await supabase
        .from('messages')
        .insert([{
            chat_id: chatId,
            sender_id: senderId,
            content: content.trim()
        }])
        .select()
        .single();

    if (!error) {
        await supabase
            .from('chats')
            .update({ updated_at: new Date().toISOString() })
            .eq('id', chatId);
    }

    return { data, error };
}

// Retorna o total e o mapa { [chat_id]: quantidade } de mensagens não lidas recebidas
export async function fetchUnreadCounts(userId) {
    if (!isSupabaseConfigured() || !userId) {
        return { total: 0, byChat: {}, error: null };
    }

    const { data, count, error } = await supabase
        .from('messages')
        .select('chat_id', { count: 'exact' })
        .neq('sender_id', userId)
        .is('read_at', null);

    if (error) {
        return { total: 0, byChat: {}, error };
    }

    const byChat = {};
    for (const row of (data || [])) {
        byChat[row.chat_id] = (byChat[row.chat_id] || 0) + 1;
    }

    return {
        total: typeof count === 'number' ? count : (data || []).length,
        byChat,
        error: null
    };
}

// Marca as mensagens recebidas de um chat como lidas via RPC segura
export async function markChatAsRead(chatId) {
    if (!isSupabaseConfigured() || !chatId) return { updated: 0, error: null };

    const { data, error } = await supabase.rpc('mark_chat_messages_read', {
        p_chat_id: chatId
    });

    return { updated: Number(data) || 0, error };
}

// Escuta em tempo real novas mensagens recebidas em qualquer chat do usuário (filtrado pelo RLS)
export function subscribeToIncomingMessages(userId, onIncoming) {
    if (!isSupabaseConfigured() || !userId) return () => {};

    const channel = supabase
        .channel(`unread-messages-${userId}`)
        .on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'messages'
            },
            (payload) => {
                if (payload.new && payload.new.sender_id !== userId) {
                    onIncoming(payload.new);
                }
            }
        )
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
}

export function subscribeToChat(chatId, onMessage) {
    if (!isSupabaseConfigured() || !chatId) return () => {};

    const channel = supabase
        .channel(`chat-messages-${chatId}`)
        .on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'messages',
                filter: `chat_id=eq.${chatId}`
            },
            (payload) => onMessage(payload.new)
        )
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
}

export async function closeDealAndReview({
    chatId,
    listingId,
    reviewerId,
    reviewedId,
    finalPrice,
    rating,
    comment
}) {
    if (!isSupabaseConfigured()) {
        return { error: { message: 'Supabase não configurado.' } };
    }

    const numericPrice = finalPrice ? Number(finalPrice) : null;

    const { error: chatError } = await supabase
        .from('chats')
        .update({
            deal_closed: true,
            final_price: Number.isFinite(numericPrice) ? numericPrice : null,
            deal_closed_at: new Date().toISOString()
        })
        .eq('id', chatId);

    if (chatError) return { error: chatError };

    const { error: reviewError } = await supabase
        .from('reviews')
        .insert([{
            chat_id: chatId,
            listing_id: listingId,
            reviewer_id: reviewerId,
            reviewed_id: reviewedId,
            rating: Number(rating),
            comment: comment ? comment.trim() : null
        }]);

    // Se o usuário já havia avaliado esse chat antes, apenas atualiza o status do negócio
    if (reviewError && reviewError.code !== '23505') {
        return { error: reviewError };
    }

    await logEvent({
        userId: reviewerId,
        eventType: 'deal_closed',
        listingId,
        metadata: { final_price: numericPrice, rating: Number(rating) }
    });

    return { error: null, alreadyReviewed: reviewError?.code === '23505' };
}