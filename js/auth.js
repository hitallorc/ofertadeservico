// js/auth.js
import { supabase, isSupabaseConfigured } from './config.js';

// Login via OAuth ('google', 'azure' para Microsoft, 'facebook' para Meta)
export async function signInWithProvider(provider) {
    if (!isSupabaseConfigured()) {
        alert('Configure a chave pública do Supabase em js/config.js antes de fazer login.');
        return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: window.location.origin
        }
    });

    if (error) {
        console.error('Erro no login:', error.message);
        alert('Não foi possível conectar com este provedor. Verifique se ele está ativado no Supabase.');
    }
}

export async function signOut() {
    if (!isSupabaseConfigured()) return;
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Erro ao sair:', error.message);
    window.location.reload();
}

export async function getCurrentUser() {
    if (!isSupabaseConfigured()) return null;

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return null;

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .maybeSingle();

    return {
        ...session.user,
        profile: profile || null
    };
}

export async function updateProfile(userId, payload) {
    if (!isSupabaseConfigured()) {
        return { error: { message: 'Supabase não configurado.' } };
    }

    const { data, error } = await supabase
        .from('profiles')
        .update({
            display_name: payload.display_name,
            bio: payload.bio || null,
            city: payload.city || null,
            state: payload.state ? payload.state.toUpperCase() : null,
            neighborhood: payload.neighborhood || null
        })
        .eq('id', userId)
        .select()
        .single();

    return { data, error };
}

export function onAuthStateChange(callback) {
    if (!isSupabaseConfigured()) return;
    supabase.auth.onAuthStateChange((_event, session) => {
        callback(session);
    });
}