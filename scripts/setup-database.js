#!/usr/bin/env node

/**
 * Database Setup Script
 * 
 * This script helps set up the database by running all SQL migrations.
 * It can be used in both development and production environments.
 * 
 * Usage:
 *   node scripts/setup-database.js
 * 
 * Requirements:
 *   - Supabase CLI installed
 *   - Environment configured (.env file or environment variables)
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Check if running in production or development
const isProduction = process.env.NODE_ENV === 'production';

function runCommand(command) {
  console.log(`Running: ${command}`);
  try {
    const output = execSync(command, { stdio: 'inherit' });
    return output;
  } catch (error) {
    console.error(`Error executing command: ${command}`);
    console.error(error.message);
    process.exit(1);
  }
}

function setupDatabaseWithSupabase() {
  console.log('Setting up database using Supabase CLI...');
  
  if (isProduction || process.env.USE_REMOTE_SUPABASE) {
    // For production or remote Supabase instance
    const projectRef = process.env.SUPABASE_PROJECT_REF;
    
    if (!projectRef) {
      console.error('Error: SUPABASE_PROJECT_REF environment variable is required');
      process.exit(1);
    }
    
    // Link to the Supabase project
    runCommand(`supabase link --project-ref ${projectRef}`);
    
    // Push migrations
    runCommand('supabase db push');
  } else {
    // For local development
    console.log('Setting up local Supabase instance...');
    
    // Check if Supabase is already running, if not start it
    try {
      runCommand('supabase status');
      console.log('Supabase is already running');
    } catch (error) {
      console.log('Starting Supabase...');
      runCommand('supabase start');
    }
    
    // Reset the database and apply migrations
    runCommand('supabase db reset');
  }
}

function manualSetup() {
  console.log('Setting up database manually...');
  
  const { 
    PGHOST, 
    PGPORT, 
    PGDATABASE, 
    PGUSER, 
    PGPASSWORD 
  } = process.env;
  
  if (!PGHOST || !PGPORT || !PGDATABASE || !PGUSER) {
    console.error('Error: Database connection details missing in environment variables');
    console.error('Required: PGHOST, PGPORT, PGDATABASE, PGUSER, PGPASSWORD');
    process.exit(1);
  }
  
  const migrationsDir = path.join(__dirname, '..', 'supabase', 'migrations');
  const files = fs.readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort(); // Ensure files are processed in order
  
  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    
    // Create command (password is passed via environment variable)
    const command = `PGPASSWORD=${PGPASSWORD} psql -h ${PGHOST} -p ${PGPORT} -U ${PGUSER} -d ${PGDATABASE} -f ${filePath}`;
    
    console.log(`Applying migration: ${file}`);
    runCommand(command);
  }
}

// Main execution
console.log('Database setup script started');

// Detect if Supabase CLI is available
let useSupabase = true;
try {
  execSync('supabase --version', { stdio: 'ignore' });
} catch (error) {
  console.log('Supabase CLI not found, using manual setup');
  useSupabase = false;
}

if (useSupabase) {
  setupDatabaseWithSupabase();
} else {
  manualSetup();
}

console.log('✅ Database setup completed successfully'); 