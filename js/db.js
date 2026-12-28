// js/db.js
import { supabase, isSupabaseConfigured } from './config.js';

// Mude para false quando quiser ocultar os anúncios de teste da vitrine
export const SHOW_DEMO_LISTINGS = true;

// Anúncios fictícios para demonstração (não poluem o Supabase nem as views de IA)
export const SAMPLE_LISTINGS = [
    {
        id: 'demo-1',
        user_id: 'demo-u1',
        is_demo: true,
        type: 'offer',
        title: 'Jardinagem Completa',
        description: 'Corte de grama, poda de cercas vivas, limpeza do terreno e retirada de folhas. Atendimento ágil com ferramentas próprias.',
        category: 'Jardinagem',
        tags: ['poda', 'jardim', 'grama', 'limpeza'],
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
        is_demo: true,
        type: 'request',
        title: 'Criação de Planilha Excel',
        description: 'Preciso de uma planilha automatizada de fluxo de caixa com dashboard mensal, categorias e gráficos prontos para apresentação.',
        category: 'Tecnologia e Excel',
        tags: ['excel', 'dashboard', 'financeiro', 'planilha'],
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
        is_demo: true,
        type: 'offer',
        title: 'Manutenção Elétrica Residencial',
        description: 'Troca de tomadas, disjuntores, instalação de chuveiros, luminárias e diagnóstico de curtos-circuitos com segurança.',
        category: 'Elétrica e Hidráulica',
        tags: ['eletricista', 'tomadas', 'chuveiro', 'reparo'],
        price: 120.00,
        deadline_text: 'Atendimento rápido',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Setor Bueno',
        service_radius_km: 25,
        status: 'active',
        profiles: { display_name: 'Carlos T.', avatar_url: null, rating_avg: 5.0, rating_count: 31 }
    },
    {
        id: 'demo-4',
        user_id: 'demo-u4',
        is_demo: true,
        type: 'request',
        title: 'Identidade Visual para Cafeteria',
        description: 'Busco designer para criar logotipo, paleta de cores, tipografia e arte simples de cardápio para inauguração de cafeteria de bairro.',
        category: 'Design e Marketing',
        tags: ['logo', 'identidade visual', 'designer', 'cardapio'],
        price: 450.00,
        deadline_text: 'Prazo: 7 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Juliana R.', avatar_url: null, rating_avg: 4.9, rating_count: 12 }
    },
    {
        id: 'demo-5',
        user_id: 'demo-u5',
        is_demo: true,
        type: 'offer',
        title: 'Faxina Completa (Apartamento até 70 m²)',
        description: 'Limpeza detalhada de sala, quartos, cozinha, banheiros e área de serviço. Materiais do cliente ou taxa adicional opcional.',
        category: 'Serviços Domésticos',
        tags: ['faxina', 'diarista', 'limpeza', 'apartamento'],
        price: 180.00,
        deadline_text: 'Agenda semanal',
        modality: 'presencial',
        city: 'Brasília',
        state: 'DF',
        neighborhood: 'Águas Claras',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Fernanda L.', avatar_url: null, rating_avg: 4.9, rating_count: 58 }
    },
    {
        id: 'demo-6',
        user_id: 'demo-u6',
        is_demo: true,
        type: 'request',
        title: 'Pintura de Sala e Dois Quartos',
        description: 'Imóvel vazio pronto para pintar (cerca de 65 m² de área interna). Tinta e fita já compradas; preciso apenas de mão de obra com acabamento limpo.',
        category: 'Reformas e Manutenção',
        tags: ['pintura', 'pintor', 'reforma', 'parede'],
        price: 850.00,
        deadline_text: 'Prazo: 5 dias',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Jardim América',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Marcos V.', avatar_url: null, rating_avg: 4.7, rating_count: 9 }
    },
    {
        id: 'demo-7',
        user_id: 'demo-u7',
        is_demo: true,
        type: 'offer',
        title: 'Aulas Particulares de Inglês (Conversação)',
        description: 'Encontros individuais online de 50 minutos focados em conversação, entrevistas de emprego e vocabulário do dia a dia. Nível básico ao avançado.',
        category: 'Aulas e Consultoria',
        tags: ['ingles', 'aulas', 'conversacao', 'professor'],
        price: 70.00,
        deadline_text: 'Horários flexíveis',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Camila O.', avatar_url: null, rating_avg: 5.0, rating_count: 37 }
    },
    {
        id: 'demo-8',
        user_id: 'demo-u8',
        is_demo: true,
        type: 'request',
        title: 'Frete de Sofá e Geladeira (Bairro a Bairro)',
        description: 'Preciso transportar um sofá de 3 lugares e uma geladeira por cerca de 8 km, ambos em andar térreo. Ajudo a carregar no local se necessário.',
        category: 'Transporte e Mudanças',
        tags: ['frete', 'mudanca', 'carreto', 'transporte'],
        price: 220.00,
        deadline_text: 'Para sábado',
        modality: 'presencial',
        city: 'Uberlândia',
        state: 'MG',
        neighborhood: 'Santa Mônica',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Rafael P.', avatar_url: null, rating_avg: 4.8, rating_count: 14 }
    },
    {
        id: 'demo-9',
        user_id: 'demo-u9',
        is_demo: true,
        type: 'offer',
        title: 'Cobertura Fotográfica de Aniversário (3h)',
        description: 'Registro espontâneo e fotos posadas do evento, com entrega de pelo menos 120 fotos editadas em alta resolução via link em até 4 dias úteis.',
        category: 'Eventos e Fotografia',
        tags: ['fotografia', 'fotografo', 'festa', 'aniversario'],
        price: 390.00,
        deadline_text: 'Fins de semana',
        modality: 'presencial',
        city: 'Curitiba',
        state: 'PR',
        neighborhood: 'Batel',
        service_radius_km: 30,
        status: 'active',
        profiles: { display_name: 'Lucas N.', avatar_url: null, rating_avg: 4.9, rating_count: 24 }
    },
    {
        id: 'demo-10',
        user_id: 'demo-u10',
        is_demo: true,
        type: 'request',
        title: 'Personal Trainer para Treino em Casa',
        description: 'Procuro profissional formado com CREF para acompanhar treinos funcionais 3 vezes por semana no início da manhã, combinando aulas presenciais e planilha.',
        category: 'Saúde e Bem-Estar',
        tags: ['personal', 'treino', 'saude', 'funcional'],
        price: 90.00,
        deadline_text: '3x por semana',
        modality: 'hibrido',
        city: 'Belo Horizonte',
        state: 'MG',
        neighborhood: 'Savassi',
        service_radius_km: 10,
        status: 'active',
        profiles: { display_name: 'Patrícia C.', avatar_url: null, rating_avg: 5.0, rating_count: 7 }
    },
    {
        id: 'demo-11',
        user_id: 'demo-u11',
        is_demo: true,
        type: 'offer',
        title: 'Montagem de Móveis (Guarda-roupa e Estante)',
        description: 'Montagem e desmontagem cuidadosa de móveis comprados pela internet, com regulagem de portas e nivelamento. Levo todas as ferramentas.',
        category: 'Geral',
        tags: ['montador', 'moveis', 'guarda-roupa', 'estante'],
        price: 140.00,
        deadline_text: 'No mesmo dia',
        modality: 'presencial',
        city: 'Campinas',
        state: 'SP',
        neighborhood: 'Cambuí',
        service_radius_km: 25,
        status: 'active',
        profiles: { display_name: 'Thiago B.', avatar_url: null, rating_avg: 4.8, rating_count: 46 }
    },
    {
        id: 'demo-12',
        user_id: 'demo-u12',
        is_demo: true,
        type: 'request',
        title: 'Site Institucional em WordPress',
        description: 'Preciso colocar no ar um site simples de 4 páginas (Início, Serviços, Sobre e Contato) responsivo para celular e integrado ao botão do WhatsApp.',
        category: 'Tecnologia e Excel',
        tags: ['site', 'wordpress', 'web', 'landing page'],
        price: 600.00,
        deadline_text: 'Prazo: 10 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Eduardo M.', avatar_url: null, rating_avg: 4.6, rating_count: 11 }
    },
    {
        id: 'demo-13',
        user_id: 'demo-u13',
        is_demo: true,
        type: 'offer',
        title: 'Reparo de Vazamentos e Troca de Registro',
        description: 'Conserto de vazamentos em pias, descargas, caixas acopladas e registros. Avaliação honesta antes de iniciar o serviço.',
        category: 'Elétrica e Hidráulica',
        tags: ['encanador', 'hidraulica', 'vazamento', 'pia'],
        price: 110.00,
        deadline_text: 'Disponível hoje',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Vila Nova',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'João Batista F.', avatar_url: null, rating_avg: 4.9, rating_count: 28 }
    },
    {
        id: 'demo-14',
        user_id: 'demo-u14',
        is_demo: true,
        type: 'request',
        title: 'Gestão de Instagram para Padaria Artesanal',
        description: 'Busco social media para planejar calendário mensal com 12 publicações (feed e stories simples) e ajudar na divulgação das fornadas semanais.',
        category: 'Design e Marketing',
        tags: ['instagram', 'social media', 'marketing', 'conteudo'],
        price: 950.00,
        deadline_text: 'Início imediato',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Beatriz A.', avatar_url: null, rating_avg: 4.9, rating_count: 15 }
    },
    {
        id: 'demo-15',
        user_id: 'demo-u15',
        is_demo: true,
        type: 'offer',
        title: 'Passadoria de Roupas (Até 30 Peças)',
        description: 'Roupas passadas com capricho e dobradas ou em cabides. Atendimento com retirada e entrega combinadas na região.',
        category: 'Serviços Domésticos',
        tags: ['passadeira', 'roupas', 'domestica', 'passadoria'],
        price: 95.00,
        deadline_text: 'Entrega em 48h',
        modality: 'presencial',
        city: 'Florianópolis',
        state: 'SC',
        neighborhood: 'Trindade',
        service_radius_km: 12,
        status: 'active',
        profiles: { display_name: 'Sônia M.', avatar_url: null, rating_avg: 5.0, rating_count: 33 }
    },
    {
        id: 'demo-16',
        user_id: 'demo-u16',
        is_demo: true,
        type: 'request',
        title: 'Instalação de Prateleiras e Cortinas',
        description: 'Preciso instalar 4 prateleiras em parede de alvenaria e 2 varões de cortina (buchas e parafusos já disponíveis). Necessário levar furadeira.',
        category: 'Reformas e Manutenção',
        tags: ['marido de aluguel', 'furadeira', 'cortina', 'prateleira'],
        price: 160.00,
        deadline_text: 'Próxima semana',
        modality: 'presencial',
        city: 'São Paulo',
        state: 'SP',
        neighborhood: 'Vila Mariana',
        service_radius_km: 10,
        status: 'active',
        profiles: { display_name: 'Henrique D.', avatar_url: null, rating_avg: 4.7, rating_count: 6 }
    },
    {
        id: 'demo-17',
        user_id: 'demo-u17',
        is_demo: true,
        type: 'offer',
        title: 'Consultoria Financeira para MEI',
        description: 'Sessão prática de 1h30 para separar finanças pessoais das da empresa, organizar fluxo de caixa e revisar precificação básica de serviços.',
        category: 'Aulas e Consultoria',
        tags: ['mei', 'consultoria', 'financeiro', 'precificacao'],
        price: 200.00,
        deadline_text: 'Sessão de 1h30',
        modality: 'hibrido',
        city: 'Rio de Janeiro',
        state: 'RJ',
        neighborhood: 'Botafogo',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Renata G.', avatar_url: null, rating_avg: 5.0, rating_count: 21 }
    },
    {
        id: 'demo-18',
        user_id: 'demo-u18',
        is_demo: true,
        type: 'request',
        title: 'Edição de Vídeos Curtos (Pacote com 5)',
        description: 'Material bruto já gravado no celular (cerca de 3 min cada). Preciso de cortes dinâmicos, legendas claras e trilha livre de direitos para Reels.',
        category: 'Eventos e Fotografia',
        tags: ['video', 'reels', 'edicao', 'legendas'],
        price: 250.00,
        deadline_text: 'Prazo: 4 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Felipe K.', avatar_url: null, rating_avg: 4.8, rating_count: 16 }
    }
];

function sanitizeSearchTerm(raw) {
    return (raw || '')
        .trim()
        .replace(/[%_,()\\"']/g, ' ')
        .replace(/\s+/g, ' ');
}

function normalizeText(raw) {
    return (raw || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function filterDemoListings({ query = '', type = 'all', category = '', modality = '', city = '', state = '' } = {}) {
    let items = [...SAMPLE_LISTINGS];
    const q = normalizeText(sanitizeSearchTerm(query));
    const normCity = normalizeText(sanitizeSearchTerm(city));
    const normState = normalizeText(state);

    if (type === 'offer' || type === 'request') {
        items = items.filter((item) => item.type === type);
    }
    if (category) {
        items = items.filter((item) => item.category === category);
    }
    if (modality) {
        items = items.filter((item) => item.modality === modality);
    }
    if (normState) {
        items = items.filter((item) => normalizeText(item.state) === normState);
    }
    if (normCity) {
        items = items.filter((item) => normalizeText(item.city).includes(normCity));
    }
    if (q) {
        items = items.filter((item) => {
            const tagsText = (item.tags || []).join(' ');
            return (
                normalizeText(item.title).includes(q) ||
                normalizeText(item.description).includes(q) ||
                normalizeText(item.category).includes(q) ||
                normalizeText(tagsText).includes(q)
            );
        });
    }

    return items;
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
        const items = filterDemoListings({ query, type, category, modality, city, state });
        return { data: items, error: null, isDemo: true, realCount: 0 };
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
    if (error) {
        return { data: [], error, isDemo: false, realCount: 0 };
    }

    const realData = data || [];
    const demoData = SHOW_DEMO_LISTINGS
        ? filterDemoListings({ query, type, category, modality, city, state })
        : [];

    return {
        data: [...realData, ...demoData],
        error: null,
        isDemo: false,
        realCount: realData.length
    };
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