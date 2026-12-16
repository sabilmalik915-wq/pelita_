
import { NextRequest, NextResponse } from 'next/server';

const allowedOrigins = [
  'https://pelita-60bvh4fes-sabilmalik915-wqs-projects.vercel.app',

  // Tambahkan URL frontend production jika sudah tersedia.
  // 'https://pelita-admin.vercel.app',
];

const allowedMethods = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'OPTIONS',
];

export function middleware(request: NextRequest) {
  const origin = request.headers.get('origin');

  const isAllowedOrigin =
    origin !== null && allowedOrigins.includes(origin);

  // Handle browser preflight request
  if (request.method === 'OPTIONS') {
    if (!isAllowedOrigin) {
      return new NextResponse(null, { status: 403 });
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
      allowedMethods.join(', ')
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
