'use client';

import React from 'react';
import { useEnvironment } from '@/lib/contexts/EnvironmentContext';

export function EnvironmentInfo() {
  const env = useEnvironment();
  
  return (
    <div className="p-4 bg-card border rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-2">Environment Information</h2>
      <div className="space-y-2">
        <p>
          <span className="font-medium">Current Environment:</span>{' '}
          <span className={`font-bold ${getEnvironmentColor(env.currentEnvironment)}`}>
            {env.currentEnvironment}
          </span>
        </p>
        <p>
          <span className="font-medium">Supabase URL:</span>{' '}
          <span className="font-mono text-sm">{env.supabaseUrl}</span>
        </p>
        <p>
          <span className="font-medium">Environment Status:</span>{' '}
          {env.isDev && <span className="text-amber-500">Development</span>}
          {env.isPreview && <span className="text-blue-500">Preview</span>}
          {env.isProduction && <span className="text-green-500">Production</span>}
        </p>
      </div>
    </div>
  );
}

// Helper function to get color based on environment
function getEnvironmentColor(env: string): string {
  switch (env) {
    case 'production':
      return 'text-green-500';
    case 'preview':
      return 'text-blue-500';
    case 'dev':
    default:
      return 'text-amber-500';
  }
} 