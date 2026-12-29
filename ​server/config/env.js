import dotenv from 'dotenv';
dotenv.config();

const hasSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'nexora_dev_secret_key_2026',
  corsOrigin: process.env.CORS_ORIGIN || '',
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  hasSupabase,
  demoMode: process.env.DEMO_MODE === 'false' && hasSupabase ? false : true,
  aiApiKey: process.env.AI_API_KEY || '',
  aiApiUrl: process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions',
  aiModel: process.env.AI_MODEL || 'gpt-4o-mini'
};
