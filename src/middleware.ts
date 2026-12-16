
import { NextRequest, NextResponse } from 'next/server';

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;

  try {
    const url = new URL(origin);

    if (url.protocol !== 'https:') {
      return false;
    }

    return /^pelita-[a-z0-9]+-sabilmalik915-wqs-projects\.vercel\.app$/.test(
      url.hostname
    );
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const origin = request.headers.get('origin');

  const allowed = isAllowedOrigin(origin);

  // Handle preflight request
  if (request.method === 'OPTIONS') {
    if (!allowed || !origin) {
      return new NextResponse(null, {
        status: 403,
      });
    }

    const response = new NextResponse(null, {
      status: 204,
    });

    response.headers.set(
      'Access-Control-Allow-Origin',
      origin
    );

    response.headers.set(
      'Access-Control-Allow-Credentials',
      'true'
    );

    response.headers.set(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, PATCH, DELETE, OPTIONS'
    );

    response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization'
    );

    response.headers.set(
      'Access-Control-Max-Age',
      '86400'
    );

    response.headers.set('Vary', 'Origin');

    return response;
  }

  const response = NextResponse.next();

  if (allowed && origin) {
    response.headers.set(
      'Access-Control-Allow-Origin',
      origin
    );

    response.headers.set(
      'Access-Control-Allow-Credentials',
      'true'
    );

    response.headers.set('Vary', 'Origin');
  }

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
