import { NextResponse } from 'next/server';

/** Ops probe: confirm which Git commit Vercel is serving (not for public SEO). */
export async function GET() {
  return NextResponse.json({
    sha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
    ref: process.env.VERCEL_GIT_COMMIT_REF ?? null,
  });
}
