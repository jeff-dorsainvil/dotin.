import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/auth') || request.nextUrl.pathname.startsWith('/auth/callback')) {
    return NextResponse.next();
  }
  
  const hasSupabaseCookies = request.cookies.getAll().some(
    cookie => cookie.name.includes('sb-')
  );

  const returnTo = request.nextUrl.searchParams.get('returnUrl') ?? '/dashboard';
  
  if (hasSupabaseCookies) {
    return NextResponse.redirect(new URL(returnTo, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/auth'],
}; 