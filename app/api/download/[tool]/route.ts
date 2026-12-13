import { NextResponse } from 'next/server'
import { getLatestRelease, isToolName, releasesPageUrl } from '@/lib/downloads'

/** Redirects straight to the newest package, so the browser downloads the file without showing GitHub. */
export async function GET(_request: Request, { params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params
  if (!isToolName(tool)) return new NextResponse('Not found', { status: 404 })

  const release = await getLatestRelease(tool)
  return NextResponse.redirect(release?.url ?? releasesPageUrl(tool), 302)
}
