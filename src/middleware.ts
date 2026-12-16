
import { NextRequest, NextResponse } from 'next/server';

const allowedOrigins = [
  'https://pelita-16op1brwl-sabilmalik915-wqs-projects.vercel.app/',
];

export function middleware(request: NextRequest) {
  const origin = request.headers.get('origin');

  const isAllowedOrigin =
    origin !== null && allowedOrigins.includes(origin);

  if (request.method === 'OPTIONS') {
    const response = new NextResponse(null, {
      status: 204,
    });

    if (isAllowedOrigin) {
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
      response.headers.set('Vary', 'Origin');
    }

    return response;
  }

  const response = NextResponse.next();

  if (isAllowedOrigin) {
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
