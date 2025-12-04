'use client';

import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import { 
  Environment, 
  EnvironmentConfig, 
  getCurrentEnvironment, 
  getEnvironmentConfig,
  getSupabaseUrl,
  getSupabaseAnonKey,
  isProduction,
  isPreview,
  isDev
} from '../env';

interface EnvironmentContextValue {
  currentEnvironment: Environment;
  config: EnvironmentConfig;
  supabaseUrl: string;
  supabaseAnonKey: string;
  isProduction: boolean;
  isPreview: boolean;
  isDev: boolean;
}

const EnvironmentContext = createContext<EnvironmentContextValue | undefined>(undefined);

export function EnvironmentProvider({ children }: Readonly<{ children: ReactNode }>) {
  const currentEnvironment = getCurrentEnvironment();
  const config = getEnvironmentConfig();

  console.log('Current environment:', currentEnvironment);
  
  const value: EnvironmentContextValue = useMemo(() => ({
    currentEnvironment,
    config,
    supabaseUrl: getSupabaseUrl(),
    supabaseAnonKey: getSupabaseAnonKey(),
    isProduction: isProduction(),
    isPreview: isPreview(),
    isDev: isDev()
  }), [currentEnvironment, config]);

  return (
    <EnvironmentContext.Provider value={value}>
      {children}
    </EnvironmentContext.Provider>
  );
}

export function useEnvironment(): EnvironmentContextValue {
  const context = useContext(EnvironmentContext);
  
  if (context === undefined) {
    throw new Error('useEnvironment must be used within an EnvironmentProvider');
  }
  
  return context;
} 