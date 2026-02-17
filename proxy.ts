import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
    const token = request.cookies.get('auth_token')?.value
    const { pathname } = request.nextUrl

    // Protected routes
    const isProtectedRoute = pathname.startsWith('/dashboard') ||
        pathname.startsWith('/check-in') ||
        pathname.startsWith('/onboarding') ||
        pathname === '/journal'

    if (isProtectedRoute && !token) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // Redirect authenticated users away from login page
    if ((pathname === '/login' || pathname === '/') && token) {
        return NextResponse.redirect(new URL('/check-in', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/',
        '/dashboard/:path*',
        '/check-in/:path*',
        '/onboarding/:path*',
        '/journal/:path*',
        '/login'
    ],
}
