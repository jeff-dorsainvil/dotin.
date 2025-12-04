# Database Migrations

This directory contains SQL migration files for the Dotin application database.

## Running Migrations

You can run these migrations using the Supabase CLI. If you haven't installed it yet, follow these steps:

1. Install Supabase CLI by following instructions at: https://supabase.io/docs/guides/cli

2. Connect to your Supabase instance:
   ```bash
   supabase link --project-ref your-project-ref
   ```

3. Push the migrations to your Supabase instance:
   ```bash
   supabase db push
   ```

## Migration Files

- `20240322_initial_schema.sql`: Creates the initial database schema with all required tables.

## Local Development

For local development with Supabase, you can use:

1. Start local Supabase:
   ```bash
   supabase start
   ```

2. Apply migrations to local instance:
   ```bash
   supabase db reset
   ```

## Manual Application

If you prefer to run the migrations manually against any PostgreSQL database:

1. Connect to your PostgreSQL database.
2. Run each migration file in the proper sequence:
   ```bash
   psql -U your_user -d your_database -f 20240322_initial_schema.sql
   ```

## Database Schema

This migration creates all tables needed for the Dotin application, including:
- Users and authentication
- Interests/categories
- Challenges system
- Progress tracking
- Social features (comments, likes, friends)
- Habit tracking
- AI recommendations 