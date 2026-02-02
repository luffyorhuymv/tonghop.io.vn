import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const session = await getServerSession()

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const bookmarks = await prisma.bookmark.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return NextResponse.json(bookmarks)
}

export async function POST(request: NextRequest) {
  const session = await getServerSession()

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { postId } = await request.json()

  if (!postId) {
    return NextResponse.json({ error: 'Post ID required' }, { status: 400 })
  }

  const existing = await prisma.bookmark.findUnique({
    where: {
      userId_postId: {
        userId: session.user.id,
        postId,
      }
    }
  })

  if (existing) {
    await prisma.bookmark.delete({
      where: { id: existing.id }
    })
    return NextResponse.json({ bookmarked: false })
  }

  await prisma.bookmark.create({
    data: {
      userId: session.user.id,
      postId,
    }
  })

  return NextResponse.json({ bookmarked: true })
}

export async function GET_STATUS(request: NextRequest) {
  const session = await getServerSession()
  const { searchParams } = new URL(request.url)
  const postId = searchParams.get('postId')

  if (!session?.user || !postId) {
    return NextResponse.json({ bookmarked: false })
  }

  const bookmark = await prisma.bookmark.findUnique({
    where: {
      userId_postId: {
        userId: session.user.id,
        postId,
      }
    }
  })

  return NextResponse.json({ bookmarked: !!bookmark })
}
