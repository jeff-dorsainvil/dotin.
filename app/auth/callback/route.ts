import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  
  if (!code) {
    return NextResponse.redirect(new URL('/auth', requestUrl.origin));
  }

  try {
    const supabase = createClient();
    
    // Exchange the code for a session
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (error) {
      console.error("Error exchanging code for session:", error);
      return NextResponse.redirect(new URL('/auth?error=session_exchange_failed', requestUrl.origin));
    }
    
    // Check if the user has a profile already
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return NextResponse.redirect(new URL('/auth', requestUrl.origin));
    }
    
    // Check if user exists in our database
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("username, profile_complete")
      .eq("id", session.user.id)
      .single();

    // If user doesn't exist in our database, create a new user record
    if (userError) {
      await supabase
        .from("users")
        .upsert({
          id: session.user.id,
          username: '', // Add empty username to be filled in the username step
          email: session.user.email ?? '',
          created_at: new Date().toISOString(),
          profile_complete: false,
        });
    }

    // Check if the user has completed their profile
    if (!userData?.profile_complete) {
      return NextResponse.redirect(new URL('/auth', requestUrl.origin));
    }
    
    // User has a complete profile, redirect to dashboard
    return NextResponse.redirect(new URL('/dashboard', requestUrl.origin));
  } catch (error) {
    console.error("Error in auth callback:", error);
    return NextResponse.redirect(new URL('/auth?error=unknown', requestUrl.origin));
  }
}