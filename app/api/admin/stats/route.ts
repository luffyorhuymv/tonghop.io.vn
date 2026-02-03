import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession()

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const [users, comments, bookmarks, views] = await Promise.all([
    prisma.user.count(),
    prisma.comment.count(),
    prisma.bookmark.count(),
    prisma.postView.count(),
  ])

  return NextResponse.json({ users, comments, bookmarks, views })
}
