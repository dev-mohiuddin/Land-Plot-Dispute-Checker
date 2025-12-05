import { auth } from './src/auth';
import { NextResponse } from 'next/server';

export async function middleware(request) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  // Protect dashboard routes
  if (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/search') ||
    pathname.startsWith('/report')
  ) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Redirect authenticated users away from auth pages
  if ((pathname === '/login' || pathname === '/register') && session) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/search/:path*',
    '/report/:path*',
    '/login',
    '/register',
  ],
};
