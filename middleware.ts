import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Auth guard placeholder
  // In production: check JWT/session for protected routes
  const { pathname } = request.nextUrl

  // Protect platform routes
  const protectedPaths = ['/feed', '/network', '/opportunities', '/jobs', '/services', '/events', '/advertise', '/rewards', '/verify', '/profile', '/companies']
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path))

  // For demo, allow all routes
  // In production, uncomment below:
  // if (isProtected && !request.cookies.get('session')) {
  //   return NextResponse.redirect(new URL('/login', request.url))
  // }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
