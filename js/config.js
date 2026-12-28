// js/config.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://lfqigmawoamfrasczuwe.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_Jz4Y_-Oy9bBSWH0BGajRPA_wW5wdkxn';

// Chave Pix para o lembrete de doação voluntária
// Recomendação: prefira uma chave aleatória (EVP) ou e-mail do projeto no lugar de CPF pessoal
export const DONATION_CONFIG = {
    pixKey: '',
    beneficiary: 'Oferta de Serviço'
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
    const url = (SUPABASE_URL || '').trim();
    const key = (SUPABASE_ANON_KEY || '').trim();

    return (
        url.startsWith('https://') &&
        !url.includes('COLE_SUA_') &&
        key.length > 0 &&
        !key.includes('COLE_SUA_')
    );
}

export const supabase = isSupabaseConfigured()
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;