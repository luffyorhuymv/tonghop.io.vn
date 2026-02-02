import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  const { postId } = await request.json()

  if (!postId) {
    return NextResponse.json({ error: 'Post ID required' }, { status: 400 })
  }

  const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown'
  
  const userAgent = request.headers.get('user-agent') || ''

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const existingView = await prisma.postView.findFirst({
    where: {
      postId,
      ip,
      createdAt: {
        gte: today
      }
    }
  })

  if (!existingView) {
    await prisma.postView.create({
      data: {
        postId,
        ip,
        userAgent,
      }
    })
  }

  const count = await prisma.postView.count({
    where: { postId }
  })

  return NextResponse.json({ count })
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const postId = searchParams.get('postId')

  if (!postId) {
    const popular = await prisma.postView.groupBy({
      by: ['postId'],
      _count: {
        postId: true
      },
      orderBy: {
        _count: {
          postId: 'desc'
        }
      },
      take: 10
    })

    return NextResponse.json({ popular })
  }

  const count = await prisma.postView.count({
    where: { postId }
  })

  return NextResponse.json({ count })
}
