// js/db.js
import { supabase, isSupabaseConfigured } from './config.js';

// Mude para false quando quiser ocultar os anúncios de teste da vitrine
export const SHOW_DEMO_LISTINGS = true;

// 18 anúncios fictícios realistas (não poluem o Supabase nem as views de IA)
export const SAMPLE_LISTINGS = [
    {
        id: 'demo-1',
        user_id: 'demo-u1',
        is_demo: true,
        type: 'request',
        title: 'Levantar muro de 12 metros',
        description: 'Preciso de pedreiro para levantar cerca de 12 metros de muro com altura de 2 metros nos fundos do lote. Material será comprado após medição no local.',
        category: 'Pedreiro e Obras',
        tags: ['pedreiro', 'muro', 'obra', 'alvenaria', 'tijolo'],
        price: null,
        price_display: 'A combinar / orçamento',
        deadline_text: 'Orçamento no local',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Centro',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Marcos V.', avatar_url: null, rating_avg: 0, rating_count: 0 }
    },
    {
        id: 'demo-2',
        user_id: 'demo-u2',
        is_demo: true,
        type: 'offer',
        title: 'Reboco, piso e porcelanato',
        description: 'Serviço completo de pedreiro: reboco, contrapiso, assentamento de cerâmica e porcelanato, pequenos reparos e reformas. Trabalho limpo e no prazo.',
        category: 'Pedreiro e Obras',
        tags: ['pedreiro', 'reboco', 'piso', 'porcelanato', 'reforma'],
        price: 200.00,
        price_display: 'Diária R$ 200 ou m²',
        deadline_text: 'Diária · Disponível esta semana',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Vila Nova',
        service_radius_km: 25,
        status: 'active',
        profiles: { display_name: 'Roberto S.', avatar_url: null, rating_avg: 4.9, rating_count: 42 }
    },
    {
        id: 'demo-3',
        user_id: 'demo-u3',
        is_demo: true,
        type: 'request',
        title: 'Trocar 4 tomadas e chuveiro',
        description: 'Preciso de eletricista para substituir 4 tomadas antigas por padrão novo e instalar um chuveiro elétrico 220V no banheiro social. Peças já compradas.',
        category: 'Eletricista',
        tags: ['eletricista', 'eletrica', 'tomada', 'chuveiro', 'reparo'],
        price: 150.00,
        price_display: 'Pago até R$ 150',
        deadline_text: 'Pago até · Urgência leve',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Setor Bueno',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Carlos T.', avatar_url: null, rating_avg: 0, rating_count: 0 }
    },
    {
        id: 'demo-4',
        user_id: 'demo-u4',
        is_demo: true,
        type: 'request',
        title: 'Pintura de sala e dois quartos',
        description: 'Casa vazia pronta para pintar (aproximadamente 65 m² internos). Tinta e fita já compradas; busco pintor caprichoso que entregue sem respingos.',
        category: 'Pintor',
        tags: ['pintor', 'pintura', 'parede', 'casa', 'tinta'],
        price: null,
        price_display: 'A combinar / orçamento',
        deadline_text: 'Prazo: 5 dias',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Jardim América',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Fernanda L.', avatar_url: null, rating_avg: 4.8, rating_count: 9 }
    },
    {
        id: 'demo-5',
        user_id: 'demo-u5',
        is_demo: true,
        type: 'offer',
        title: 'Pintura residencial e portões',
        description: 'Pintura interna e externa, massa corrida, textura, portas e portões metálicos. Faço orçamento rápido sem compromisso na cidade.',
        category: 'Pintor',
        tags: ['pintor', 'pintura', 'massa corrida', 'portao', 'reforma'],
        price: 22.00,
        price_display: 'A partir de R$ 22 / m²',
        deadline_text: 'Por m² · Orçamento grátis',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Setor Oeste',
        service_radius_km: 30,
        status: 'active',
        profiles: { display_name: 'Valdemir A.', avatar_url: null, rating_avg: 5.0, rating_count: 27 }
    },
    {
        id: 'demo-6',
        user_id: 'demo-u6',
        is_demo: true,
        type: 'offer',
        title: 'Jardinagem completa e poda',
        description: 'Corte de grama, poda de cercas vivas, limpeza do quintal e retirada das folhas em sacos. Levo roçadeira e ferramentas próprias.',
        category: 'Jardinagem e Roçada',
        tags: ['jardinagem', 'jardim', 'grama', 'poda', 'rocada', 'quintal'],
        price: 100.00,
        price_display: 'A partir de R$ 100',
        deadline_text: 'Disponível hoje',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Centro',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'João Batista F.', avatar_url: null, rating_avg: 4.9, rating_count: 34 }
    },
    {
        id: 'demo-7',
        user_id: 'demo-u7',
        is_demo: true,
        type: 'offer',
        title: 'Conserto de vazamento e registro',
        description: 'Troca de sifão, reparo de caixa acoplada, vazamento em torneira, pia ou registro. Avaliação transparente antes de executar.',
        category: 'Encanador / Hidráulica',
        tags: ['encanador', 'hidraulica', 'vazamento', 'pia', 'descarga', 'registro'],
        price: 80.00,
        price_display: 'Visita R$ 80 + serviço',
        deadline_text: 'Visita · Atendimento rápido',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Vila Nova',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Antônio P.', avatar_url: null, rating_avg: 4.9, rating_count: 28 }
    },
    {
        id: 'demo-8',
        user_id: 'demo-u8',
        is_demo: true,
        type: 'offer',
        title: 'Faxina completa (casa ou apto)',
        description: 'Limpeza detalhada de sala, quartos, cozinha, banheiros e área de serviço. Referências disponíveis para residências e escritórios.',
        category: 'Faxina e Diarista',
        tags: ['faxina', 'diarista', 'limpeza', 'casa', 'apartamento'],
        price: 180.00,
        price_display: 'Diária R$ 180',
        deadline_text: 'Diária · Agenda semanal',
        modality: 'presencial',
        city: 'Brasília',
        state: 'DF',
        neighborhood: 'Águas Claras',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Maria Helena S.', avatar_url: null, rating_avg: 4.9, rating_count: 58 }
    },
    {
        id: 'demo-9',
        user_id: 'demo-u9',
        is_demo: true,
        type: 'request',
        title: 'Frete de sofá e geladeira',
        description: 'Preciso transportar um sofá de 3 lugares e uma geladeira por cerca de 8 km, ambos em andar térreo. Ajudo a carregar se precisar.',
        category: 'Frete e Mudanças',
        tags: ['frete', 'carreto', 'mudanca', 'transporte', 'sofa'],
        price: 220.00,
        price_display: 'Pago até R$ 220',
        deadline_text: 'Pago até · Para sábado',
        modality: 'presencial',
        city: 'Uberlândia',
        state: 'MG',
        neighborhood: 'Santa Mônica',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Rafael P.', avatar_url: null, rating_avg: 4.8, rating_count: 14 }
    },
    {
        id: 'demo-10',
        user_id: 'demo-u10',
        is_demo: true,
        type: 'offer',
        title: 'Montagem de guarda-roupa e estante',
        description: 'Montagem e desmontagem cuidadosa de móveis novos ou usados, com regulagem de portas e nivelamento. Levo furadeira e ferramentas.',
        category: 'Montador de Móveis',
        tags: ['montador', 'moveis', 'guarda-roupa', 'estante', 'furadeira'],
        price: 140.00,
        price_display: 'A partir de R$ 140',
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
        id: 'demo-11',
        user_id: 'demo-u11',
        is_demo: true,
        type: 'request',
        title: 'Instalar 4 prateleiras e cortinas',
        description: 'Preciso furar parede de alvenaria para colocar 4 prateleiras e 2 varões de cortina. Buchas e parafusos já estão comigo.',
        category: 'Montador de Móveis',
        tags: ['montador', 'marido de aluguel', 'prateleira', 'cortina', 'furadeira'],
        price: 160.00,
        price_display: 'Pago até R$ 160',
        deadline_text: 'Pago até · Próxima semana',
        modality: 'presencial',
        city: 'São Paulo',
        state: 'SP',
        neighborhood: 'Vila Mariana',
        service_radius_km: 10,
        status: 'active',
        profiles: { display_name: 'Henrique D.', avatar_url: null, rating_avg: 4.7, rating_count: 6 }
    },
    {
        id: 'demo-12',
        user_id: 'demo-u12',
        is_demo: true,
        type: 'request',
        title: 'Limpeza de caixa d\'água e calhas',
        description: 'Caixa de 1.000 litros em casa térrea com acesso fácil ao telhado, além de tirar folhas de duas calhas laterais.',
        category: 'Encanador / Hidráulica',
        tags: ['encanador', 'caixa dagua', 'calha', 'limpeza', 'manutencao'],
        price: null,
        price_display: 'A combinar / orçamento',
        deadline_text: 'Sem pressa · Combine horário',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Setor Primavera',
        service_radius_km: 15,
        status: 'active',
        profiles: { display_name: 'Sônia M.', avatar_url: null, rating_avg: 5.0, rating_count: 11 }
    },
    {
        id: 'demo-13',
        user_id: 'demo-u13',
        is_demo: true,
        type: 'request',
        title: 'Roçada de lote e retirada de mato',
        description: 'Lote plano de aproximadamente 360 m² com mato médio. Preciso roçar tudo e deixar amontoado na frente ou retirar.',
        category: 'Jardinagem e Roçada',
        tags: ['jardinagem', 'rocada', 'lote', 'mato', 'limpeza'],
        price: 180.00,
        price_display: 'Pago até R$ 180',
        deadline_text: 'Pago até · Esta semana',
        modality: 'presencial',
        city: 'Goiânia',
        state: 'GO',
        neighborhood: 'Residencial Eldorado',
        service_radius_km: 20,
        status: 'active',
        profiles: { display_name: 'Eduardo M.', avatar_url: null, rating_avg: 4.6, rating_count: 8 }
    },
    {
        id: 'demo-14',
        user_id: 'demo-u14',
        is_demo: true,
        type: 'offer',
        title: 'Manutenção elétrica residencial',
        description: 'Instalação de ventilador de teto, luminárias, disjuntores, tomadas 110/220V e revisão de fiação antiga com segurança.',
        category: 'Eletricista',
        tags: ['eletricista', 'eletrica', 'disjuntor', 'fiacao', 'ventilador'],
        price: 100.00,
        price_display: 'Visita R$ 100 + peça',
        deadline_text: 'Visita · Atendo sábado',
        modality: 'presencial',
        city: 'Brasília',
        state: 'DF',
        neighborhood: 'Taguatinga',
        service_radius_km: 25,
        status: 'active',
        profiles: { display_name: 'Cláudio R.', avatar_url: null, rating_avg: 5.0, rating_count: 31 }
    },
    {
        id: 'demo-15',
        user_id: 'demo-u15',
        is_demo: true,
        type: 'offer',
        title: 'Carreto e pequenas mudanças',
        description: 'Caminhonete com cordas e cobertores para levar móveis, eletrodomésticos, materiais de construção e pequenas mudanças na cidade e região.',
        category: 'Frete e Mudanças',
        tags: ['frete', 'carreto', 'mudanca', 'caminhonete', 'material'],
        price: null,
        price_display: 'A combinar por distância',
        deadline_text: 'Todos os dias',
        modality: 'presencial',
        city: 'Minaçu',
        state: 'GO',
        neighborhood: 'Centro',
        service_radius_km: 80,
        status: 'active',
        profiles: { display_name: 'José Carlos D.', avatar_url: null, rating_avg: 4.9, rating_count: 23 }
    },
    {
        id: 'demo-16',
        user_id: 'demo-u16',
        is_demo: true,
        type: 'request',
        title: 'Criação de planilha Excel',
        description: 'Preciso de uma planilha simples de fluxo de caixa com resumo mensal, controle de entradas/saídas e gráficos prontos para acompanhar vendas.',
        category: 'Tecnologia e Excel',
        tags: ['excel', 'planilha', 'financeiro', 'dashboard', 'remoto'],
        price: 150.00,
        price_display: 'Pago até R$ 150',
        deadline_text: 'Pago até · Prazo: 2 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Amanda M.', avatar_url: null, rating_avg: 4.8, rating_count: 19 }
    },
    {
        id: 'demo-17',
        user_id: 'demo-u17',
        is_demo: true,
        type: 'request',
        title: 'Logotipo e cardápio para cafeteria',
        description: 'Busco designer para criar logotipo simples, cores e arte de cardápio para impressão e envio pelo WhatsApp.',
        category: 'Design e Marketing',
        tags: ['logo', 'design', 'cardapio', 'arte', 'remoto'],
        price: 450.00,
        price_display: 'Orçamento até R$ 450',
        deadline_text: 'Pago até · Prazo: 7 dias',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Juliana R.', avatar_url: null, rating_avg: 4.9, rating_count: 12 }
    },
    {
        id: 'demo-18',
        user_id: 'demo-u18',
        is_demo: true,
        type: 'offer',
        title: 'Aulas particulares de inglês',
        description: 'Aulas individuais pela internet (50 minutos) focadas em conversação do dia a dia, viagem e trabalho. Nível iniciante ao avançado.',
        category: 'Aulas e Consultoria',
        tags: ['ingles', 'aula', 'professor', 'conversacao', 'remoto'],
        price: 70.00,
        price_display: 'Por R$ 70 / hora',
        deadline_text: 'Horários flexíveis',
        modality: 'remoto',
        city: null,
        state: null,
        neighborhood: null,
        service_radius_km: null,
        status: 'active',
        profiles: { display_name: 'Camila O.', avatar_url: null, rating_avg: 5.0, rating_count: 37 }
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

function filterDemoListings({
    query = '',
    type = 'all',
    category = '',
    categoryTerms = [],
    modality = '',
    city = '',
    state = ''
} = {}) {
    let items = [...SAMPLE_LISTINGS];
    const q = normalizeText(sanitizeSearchTerm(query));
    const normCity = normalizeText(sanitizeSearchTerm(city));
    const normState = normalizeText(state);
    const normTerms = (categoryTerms || []).map((t) => normalizeText(sanitizeSearchTerm(t))).filter(Boolean);

    if (type === 'offer' || type === 'request') {
        items = items.filter((item) => item.type === type);
    }
    if (normTerms.length > 0) {
        items = items.filter((item) => {
            const haystack = normalizeText(
                `${item.category} ${item.title} ${item.description} ${(item.tags || []).join(' ')}`
            );
            return normTerms.some((term) => haystack.includes(term));
        });
    } else if (category) {
        const normCat = normalizeText(category);
        items = items.filter((item) => normalizeText(item.category).includes(normCat));
    }
    if (modality) {
        items = items.filter((item) => item.modality === modality);
    }
    if (normState) {
        items = items.filter((item) => normalizeText(item.state) === normState);
    }
    if (normCity) {
        items = items.filter((item) => {
            const locText = normalizeText(`${item.city || ''} ${item.neighborhood || ''}`);
            return locText.includes(normCity);
        });
    }
    if (q) {
        items = items.filter((item) => {
            const haystack = normalizeText(
                `${item.title} ${item.description} ${item.category} ${(item.tags || []).join(' ')}`
            );
            return haystack.includes(q);
        });
    }

    return items;
}

export async function fetchListings({
    query = '',
    type = 'all',
    category = '',
    categoryTerms = [],
    modality = '',
    city = '',
    state = '',
    limit = 40
} = {}) {
    if (!isSupabaseConfigured()) {
        const items = filterDemoListings({ query, type, category, categoryTerms, modality, city, state });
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

    const safeTerms = (categoryTerms || []).map(sanitizeSearchTerm).filter(Boolean);
    if (safeTerms.length > 0) {
        const clauses = safeTerms.flatMap((t) => [
            `category.ilike.%${t}%`,
            `title.ilike.%${t}%`,
            `description.ilike.%${t}%`
        ]);
        req = req.or(clauses.join(','));
    } else if (category) {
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
        if (cleanCity) req = req.or(`city.ilike.%${cleanCity}%,neighborhood.ilike.%${cleanCity}%`);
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
        ? filterDemoListings({ query, type, category, categoryTerms, modality, city, state })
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