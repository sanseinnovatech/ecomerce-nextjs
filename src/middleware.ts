import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const res = NextResponse.next()
  if (!request.cookies.get('demo-visits')) {
    res.cookies.set('demo-visits', '1', { path: '/' })
  }
  return res
}

// Only run on these matchers
export const config = {
  matcher: ['/((?!_next|api).*)'],
}
