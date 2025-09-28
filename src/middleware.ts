import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const pathname = req.nextUrl.pathname

    // Allow access to public routes and auth pages
    if (pathname === '/' || 
        pathname.startsWith('/api/auth') || 
        pathname.startsWith('/login') || 
        pathname.startsWith('/register') ||
        pathname.startsWith('/unauthorized')) {
      return NextResponse.next()
    }

    // Role-based routing for protected routes
    if (token) {
      const userRole = token.role

      // Student routes
      if (pathname.startsWith('/student')) {
        if (userRole !== 'STUDENT') {
          return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
      }

      // Teacher routes
      if (pathname.startsWith('/teacher')) {
        if (userRole !== 'TEACHER') {
          return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
      }

      // Admin routes
      if (pathname.startsWith('/admin')) {
        if (userRole !== 'ADMIN') {
          return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname

        // Always allow access to auth pages and public routes
        if (pathname.startsWith('/login') || 
            pathname.startsWith('/register') || 
            pathname === '/' || 
            pathname.startsWith('/api/auth') ||
            pathname.startsWith('/unauthorized')) {
          return true
        }

        // Require token for dashboard routes
        if (pathname.startsWith('/student') || 
            pathname.startsWith('/teacher') || 
            pathname.startsWith('/admin')) {
          return !!token
        }

        // Allow all other routes
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}
