import { NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/login', '/_next', '/favicon.ico'];
const AUTH_REQUIRED = ['/admin', '/dashboard', '/checkout'];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const token = request.cookies.get('app_auth')?.value;
  const needsAuth = AUTH_REQUIRED.some((p) => pathname.startsWith(p));
  console.log(needsAuth, "needsAuth", token, "hello redireact");
  if (needsAuth && !token) {
    console.log(token, "token");
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
