// js/db.js
import { supabase, isSupabaseConfigured } from './config.js';

// Cards de pré-visualização exibidos apenas enquanto js/config.js não tiver a anon key
export const SAMPLE_LISTINGS = [
    {
        id: 'demo-1',
        user_id: 'demo-u1',
        type: 'offer',
        title: 'Jardinagem Completa',
        description: 'Corte de grama, poda de cercas vivas, limpeza do terreno e retirada de folhas. Atendimento ágil com ferramentas próprias.',
        category: 'Jardinagem',
        tags: ['poda', 'jardim', 'limpeza'],
        price: 100.00,
        deadline_text: 'Disponível hoje',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Centro',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Roberto S.', avatar_url: null, rating_avg: 4.9, rating_count: 42 }
    },
    {
        id: 'demo-2',
        user_id: 'demo-u2',
        type: 'request',
        title: 'Criação de Planilha Excel',
        description: 'Preciso de uma planilha automatizada de fluxo de caixa com dashboard mensal, categorias e gráficos prontos para apresentação.',
        category: 'Tecnologia e Excel',
        tags: ['excel', 'dashboard', 'financeiro'],
        price: 150.00,
        deadline_text: 'Prazo: 2 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Amanda M.', avatar_url: null, rating_avg: 4.8, rating_count: 19 }
    },
    {
        id: 'demo-3',
        user_id: 'demo-u3',
        type: 'offer',
        title: 'Manutenção Elétrica Residencial',
        description: 'Troca de tomadas, disjuntores, instalação de chuveiros, luminárias e diagnóstico de curtos-circuitos com segurança.',
        category: 'Elétrica e Hidráulica',
        tags: ['eletricista', 'tomadas', 'reparo'],
        price: 120.00,
        deadline_text: 'Atendimento rápido',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Setor Bueno',
        service_radius_km: 25,
        status: 'active',
        profiles: { display_name: 'Carlos T.', avatar_url: null, rating_avg: 5.0, rating_count: 31 }
    }
];

function sanitizeSearchTerm(raw) {
    return (raw || '')
        .trim()
        .replace(/[%_,()\\"']/g, ' ')
        .replace(/\s+/g, ' ');
}

export async function fetchListings({
    query = '',
    type = 'all',
    category = '',
    modality = '',
    city = '',
    state = '',
    limit = 30
} = {}) {
    if (!isSupabaseConfigured()) {
        let items = [...SAMPLE_LISTINGS];
        const q = sanitizeSearchTerm(query).toLowerCase();
        if (type === 'offer' || type === 'request') {
            items = items.filter((item) => item.type === type);
        }
        if (category) items = items.filter((item) => item.category === category);
        if (modality) items = items.filter((item) => item.modality === modality);
        if (q) {
            items = items.filter(
                (item) =>
                    item.title.toLowerCase().includes(q) ||
                    item.description.toLowerCase().includes(q) ||
                    item.category.toLowerCase().includes(q)
            );
        }
        return { data: items, error: null, isDemo: true };
    }

    let req = supabase
        .from('listings')
        .select(`
            *,
            profiles:user_id (id, display_name, avatar_url, rating_avg, rating_count, city, state)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(limit);

    if (type === 'offer' || type === 'request') {
        req = req.eq('type', type);
    }
    if (category) {
        req = req.eq('category', category);
    }
    if (modality) {
        req = req.eq('modality', modality);
    }
    if (state) {
        req = req.eq('state', state.toUpperCase());
    }
    if (city) {
        const cleanCity = sanitizeSearchTerm(city);
        if (cleanCity) req = req.ilike('city', `%${cleanCity}%`);
    }

    const cleanQuery = sanitizeSearchTerm(query);
    if (cleanQuery) {
        req = req.or(
            `title.ilike.%${cleanQuery}%,description.ilike.%${cleanQuery}%,category.ilike.%${cleanQuery}%`
        );
    }

    const { data, error } = await req;
    return { data: data || [], error, isDemo: false };
}

export async function fetchMyListings(userId) {
    if (!isSupabaseConfigured() || !userId) return { data: [], error: null };

    const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    return { data: data || [], error };
}

export async function createListing(payload) {
    if (!isSupabaseConfigured()) {
        return { error: { message: 'Supabase não configurado em js/config.js.' } };
    }

    const { data, error } = await supabase
        .from('listings')
        .insert([payload])
        .select(`
            *,
            profiles:user_id (id, display_name, avatar_url, rating_avg, rating_count, city, state)
        `)
        .single();

    return { data, error };
}

export async function updateListingStatus(listingId, status) {
    if (!isSupabaseConfigured()) return { error: { message: 'Supabase não configurado.' } };

    const { data, error } = await supabase
        .from('listings')
        .update({ status })
        .eq('id', listingId)
        .select()
        .single();

    return { data, error };
}

export async function deleteListing(listingId) {
    if (!isSupabaseConfigured()) return { error: { message: 'Supabase não configurado.' } };

    const { error } = await supabase
        .from('listings')
        .delete()
        .eq('id', listingId);

    return { error };
}

export async function createReport({ reporterId, listingId, reason, details }) {
    if (!isSupabaseConfigured()) return { error: { message: 'Supabase não configurado.' } };

    const { error } = await supabase
        .from('reports')
        .insert([{
            reporter_id: reporterId,
            listing_id: listingId,
            reason,
            details: details || null
        }]);

    return { error };
}

// Coleta de inteligência: buscas e demanda reprimida
export async function logSearch({ userId = null, queryText, listingType = 'all', city = null, state = null, resultsCount = 0 }) {
    if (!isSupabaseConfigured() || !queryText || !queryText.trim()) return;

    await supabase.from('search_logs').insert([{
        user_id: userId,
        query_text: queryText.trim(),
        listing_type: listingType,
        city: city || null,
        state: state ? state.toUpperCase() : null,
        results_count: resultsCount
    }]);
}

// Coleta de inteligência: eventos de funil e cliques de doação Pix
export async function logEvent({ userId = null, eventType, listingId = null, city = null, state = null, metadata = {} }) {
    if (!isSupabaseConfigured() || !eventType) return;

    await supabase.from('analytics_events').insert([{
        user_id: userId,
        event_type: eventType,
        listing_id: listingId,
        city: city || null,
        state: state ? state.toUpperCase() : null,
        metadata
    }]);
}