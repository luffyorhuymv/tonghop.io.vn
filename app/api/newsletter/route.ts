import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const emailSchema = z.object({
  email: z.string().email(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = emailSchema.parse(body)

    const existing = await prisma.newsletter.findUnique({
      where: { email }
    })

    if (existing) {
      if (existing.active) {
        return NextResponse.json(
          { error: 'Email already subscribed' },
          { status: 400 }
        )
      } else {
        await prisma.newsletter.update({
          where: { email },
          data: { active: true }
        })
        return NextResponse.json({ message: 'Resubscribed successfully' })
      }
    }

    await prisma.newsletter.create({
      data: { email }
    })

    return NextResponse.json({ message: 'Subscribed successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid email' },
      { status: 400 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = emailSchema.parse(body)

    await prisma.newsletter.updateMany({
      where: { email },
      data: { active: false }
    })

    return NextResponse.json({ message: 'Unsubscribed successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid email' },
      { status: 400 }
    )
  }
}
