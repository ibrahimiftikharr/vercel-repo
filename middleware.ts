import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Middleware to handle authentication and routing logic
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Add custom headers for security
  const response = NextResponse.next()
  response.headers.set('x-custom-header', 'recipe-share-app')
  response.headers.set('x-pathname', pathname)

  // Simulate authentication check for /dashboard route
  if (pathname.startsWith('/dashboard')) {
    const isAuthenticated = request.cookies.get('user-token')
    
    if (!isAuthenticated) {
      // Redirect to home if not authenticated
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // Add tracking for recipe views
  if (pathname.startsWith('/recipe/')) {
    console.log(`Recipe viewed: ${pathname}`)
  }

  return response
}

// Configure which paths middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
