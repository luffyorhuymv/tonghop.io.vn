import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const postId = searchParams.get('postId')

  if (!postId) {
    return NextResponse.json({ error: 'Post ID required' }, { status: 400 })
  }

  const count = await prisma.like.count({
    where: { postId }
  })

  const session = await getServerSession()
  let liked = false

  if (session?.user) {
    const like = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId,
        }
      }
    })
    liked = !!like
  }

  return NextResponse.json({ count, liked })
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

  const existing = await prisma.like.findUnique({
    where: {
      userId_postId: {
        userId: session.user.id,
        postId,
      }
    }
  })

  if (existing) {
    await prisma.like.delete({
      where: { id: existing.id }
    })
    const count = await prisma.like.count({ where: { postId } })
    return NextResponse.json({ liked: false, count })
  }

  await prisma.like.create({
    data: {
      userId: session.user.id,
      postId,
    }
  })

  const count = await prisma.like.count({ where: { postId } })
  return NextResponse.json({ liked: true, count })
}
