import { NextResponse } from 'next/server';

/** GSC junk paths rewrite here for a 410 before App Router 404. */
export function GET() {
  return new NextResponse('Gone', {
    status: 410,
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}

export function HEAD() {
  return GET();
}
