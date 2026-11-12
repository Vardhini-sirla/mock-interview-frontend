import { NextRequest, NextResponse } from 'next/server';

export const config = {
  // Everything except Next's static build assets and the favicon
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

/** Routes that are publicly accessible without Basic Auth. */
const PUBLIC_PATHS = new Set(['/', '/login']);

/** Returns true if the pathname looks like a static file (has a file extension). */
function isStaticAsset(pathname: string): boolean {
  return /\.\w{2,10}$/.test(pathname);
}

function unauthorized() {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Mock Interview", charset="UTF-8"' },
  });
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow public pages and static assets through without auth
  if (PUBLIC_PATHS.has(pathname) || isStaticAsset(pathname)) {
    return NextResponse.next();
  }

  const user = process.env.SITE_USER;
  const password = process.env.SITE_PASSWORD;

  // No credentials configured: open in local dev, closed everywhere else
  if (!user || !password) {
    if (process.env.NODE_ENV === 'development') return NextResponse.next();
    return new NextResponse('Site password not configured', { status: 503 });
  }

  const header = req.headers.get('authorization');
  if (!header?.startsWith('Basic ')) return unauthorized();

  let decoded = '';
  try {
    decoded = atob(header.slice(6));
  } catch {
    return unauthorized();
  }
  const sep = decoded.indexOf(':');
  if (sep === -1) return unauthorized();

  const u = decoded.slice(0, sep);
  const p = decoded.slice(sep + 1);
  if (u === user && p === password) return NextResponse.next();
  return unauthorized();
}
