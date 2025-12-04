export type Environment = 'production' | 'preview' | 'dev';

export interface EnvironmentConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
  openaiApiKey: string;
}

const environmentConfigs: Record<Environment, EnvironmentConfig> = {
  production: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    openaiApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '',
  },
  preview: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    openaiApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '',
  },
  dev: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    openaiApiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '',
  },
};

export function getCurrentEnvironment(): Environment {
  // In Next.js, VERCEL_ENV is set in Vercel deployments
  if (typeof window === 'undefined') {
    if (process.env.VERCEL_ENV === 'production') return 'production';
    if (process.env.VERCEL_ENV === 'preview') return 'preview';

    return 'dev';

  } else {
    const hostname = window.location.hostname;
    if (hostname === 'www.dotin.vercel.app') return 'production';
    if (hostname === 'preview.dotin.vercel.app') return 'preview';
    return 'dev';
  }
}

export function getEnvironmentConfig(): EnvironmentConfig {
  const environment = getCurrentEnvironment();
  return environmentConfigs[environment];
}

const currentEnvironmentConfig = getEnvironmentConfig();

export function getSupabaseUrl(): string {
  return currentEnvironmentConfig.supabaseUrl;
}

export function getSupabaseAnonKey(): string {
  return currentEnvironmentConfig.supabaseAnonKey;
}

export function isProduction(): boolean {
  return getCurrentEnvironment() === 'production';
}

export function isPreview(): boolean {
  return getCurrentEnvironment() === 'preview';
}

export function isDev(): boolean {
  return getCurrentEnvironment() === 'dev';
}

export function validateEnv() {
  const requiredEnvVars = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_OPENAI_API_KEY",
    "OPENAI_API_KEY"
  ];

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }
}

export function getEnvVar(
  key: string, 
  fallbacks?: { 
    production?: string; 
    preview?: string; 
    dev?: string; 
  }
): string | undefined {
  const value = process.env[key];
  if (value) return value;
  
  if (fallbacks) {
    const env = getCurrentEnvironment();
    return fallbacks[env];
  }
  
  return undefined;
}

export function getRequiredEnvVar(
  key: string,
  fallbacks?: { 
    production?: string; 
    preview?: string; 
    dev?: string; 
  }
): string {
  const value = getEnvVar(key, fallbacks);
  if (!value) {
    throw new Error(`Required environment variable ${key} is not defined`);
  }
  return value;
}
