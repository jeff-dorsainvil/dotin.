#!/usr/bin/env ts-node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

/**
 * Load the environment variables from the .env.local file
 * @param envPath - The path to the .env.local file
 * @returns The environment variables
 */
function loadEnvFile(envPath: string): Record<string, string> {
  try {
    if (fs.existsSync(envPath)) {
      return dotenv.parse(fs.readFileSync(envPath));
    }
  } catch (error) {
    console.error(`Error loading ${envPath}:`, error);
  }
  return {};
}

/**
 * Generate the types for the project
 */
function generateTypes() {
  try {
    // Load environment variables from .env.local
    const envPath = path.resolve(process.cwd(), '.env.local');
    const env = loadEnvFile(envPath);
    
    const projectId = env.NEXT_PUBLIC_SUPABASE_PROJECT_ID;
    
    if (!projectId) {
      throw new Error('NEXT_PUBLIC_SUPABASE_PROJECT_ID not found in .env.local');
    }

    // Ensure the types directory exists
    const typesDir = path.resolve(process.cwd(), 'types');
    if (!fs.existsSync(typesDir)) {
      fs.mkdirSync(typesDir, { recursive: true });
    }

    // Generate types using Supabase CLI
    console.log('Generating types from Supabase schema...');
    execSync(`supabase gen types typescript --project-id "${projectId}" --schema public > lib/database.types.ts`, {
      stdio: 'inherit',
    });

    console.log('✅ Types generated successfully!');
    console.log('📁 Location: lib/database.types.ts');

  } catch (error) {
    console.error('❌ Error generating types:', error);
    process.exit(1);
  }
}

generateTypes(); 