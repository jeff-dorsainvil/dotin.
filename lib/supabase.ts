import {
  createClient as createSupabaseClient,
  SupabaseClient,
  SupabaseClientOptions,
} from "@supabase/supabase-js";
import type { Database } from "./database.types";

// Define consistent Supabase options to be used everywhere
const supabaseOptions: SupabaseClientOptions<"public"> = {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
};

// Singleton instance
let supabaseInstance: SupabaseClient<Database> | null = null;

/**
 * Creates or returns a Supabase client instance
 * Uses a singleton pattern to ensure the same instance is used throughout the app
 */
export const createClient = (): SupabaseClient<Database> => {
  // If we already have an instance, return it
  if (supabaseInstance) {
    return supabaseInstance;
  }
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase environment variables");
  }

  // Create a new instance with consistent options
  supabaseInstance = createSupabaseClient<Database>(
    supabaseUrl, 
    supabaseKey, 
    supabaseOptions
  );

  return supabaseInstance;
};

/**
 * Helper to get a fresh client with the same config
 * Useful in case you need to force a new instance (rarely needed)
 */
export const getNewClient = (): SupabaseClient<Database> => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase environment variables");
  }

  return createSupabaseClient<Database>(supabaseUrl, supabaseKey, supabaseOptions);
};
