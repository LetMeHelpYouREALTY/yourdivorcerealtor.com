import type { NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './libs/I18nRouting';

// Create the next-intl middleware for i18n routing
const intlMiddleware = createIntlMiddleware(routing);

function isGscJunkPath(pathname: string): boolean {
  const candidates = [pathname];
  try {
    const decoded = decodeURIComponent(pathname);
    if (decoded !== pathname) {
      candidates.push(decoded);
    }
  } catch {
    // ignore malformed sequences
  }
  for (const p of candidates) {
    if (p === '/$' || p === '/&' || p === '/%24' || p === '/%26' || /^\/[$&]+$/.test(p)) {
      return true;
    }
  }
  return false;
}

/**
 * Next.js 16 proxy.ts replaces middleware.ts
 * Runs on Node.js runtime (not Edge)
 * Handles redirects, i18n routing, and request processing
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';
  const pathname = request.nextUrl.pathname;

  // GSC junk URLs (/$ , /& ) — 410 so crawlers drop them (encoded paths included)
  if (isGscJunkPath(pathname)) {
    return new Response('Gone', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  // Redirect non-www to www (primary domain)
  if (hostname === 'yourdivorcerealtor.com' || hostname === 'yourdivorcerealtor.com:3000') {
    url.hostname = 'www.yourdivorcerealtor.com';
    return Response.redirect(url, 301);
  }

  // Default locale uses as-needed prefix — canonical URLs omit /en
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    url.pathname = pathname === '/en' ? '/' : pathname.slice(3) || '/';
    return Response.redirect(url, 301);
  }

  // Handle trailing slashes - remove trailing slash except for root
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.slice(0, -1);
    return Response.redirect(url, 301);
  }

  // Skip i18n for API routes, static files, and Next.js internals
  if (
    pathname.startsWith('/api')
    || pathname.startsWith('/_next')
    || pathname.startsWith('/_vercel')
    || pathname.includes('.')
  ) {
    return undefined;
  }

  // Apply i18n middleware for all other routes
  return intlMiddleware(request);
}

// Export config for matcher (required for proxy.ts in Next.js 16)
export const config = {
  matcher: [
    '/',
    '/$',
    '/&',
    '/%24',
    '/%26',
    '/(en)/:path*',
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
};
