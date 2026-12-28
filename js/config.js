// js/config.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://lfqigmawoamfrasczuwe.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_Jz4Y_-Oy9bBSWH0BGajRPA_wW5wdkxn';

// Chave Pix para o lembrete de doação voluntária
export const DONATION_CONFIG = {
    pixKey: '028.821.641-57',
    beneficiary: 'Oferta de Serviço - Stephanny'
};

export const CATEGORIES = [
    'Jardinagem',
    'Elétrica e Hidráulica',
    'Tecnologia e Excel',
    'Design e Marketing',
    'Serviços Domésticos',
    'Reformas e Manutenção',
    'Aulas e Consultoria',
    'Transporte e Mudanças',
    'Eventos e Fotografia',
    'Saúde e Bem-Estar',
    'Geral'
];

export function isSupabaseConfigured() {
    return (
        Boolean(SUPABASE_URL) &&
        Boolean(SUPABASE_ANON_KEY) &&
        !SUPABASE_ANON_KEY.includes('sb_publishable_Jz4Y_-Oy9bBSWH0BGajRPA_wW5wdkxn')
    );
}

export const supabase = isSupabaseConfigured()
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;