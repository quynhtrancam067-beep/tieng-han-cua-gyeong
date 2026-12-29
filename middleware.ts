import { NextRequest, NextResponse } from 'next/server';
export function middleware(req: NextRequest) {
  const password = process.env.APP_PASSWORD;
  if (!password) return NextResponse.next();
  const path = req.nextUrl.pathname;
  if (path.startsWith('/login') || path.startsWith('/api/login') || path.startsWith('/_next') || path === '/favicon.ico') return NextResponse.next();
  if (req.cookies.get('gyeong_access')?.value !== password) return NextResponse.redirect(new URL('/login', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/((?!.*\\.).*)', '/api/:path*'] };
