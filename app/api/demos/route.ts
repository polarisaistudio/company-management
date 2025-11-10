import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/db'

// POST create new demo
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      projectId,
      demoDate,
      demoNotes,
      feedback,
      attendees,
      conductedBy,
    } = body

    // Validate required fields
    if (!projectId || !demoDate || !conductedBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const demo = await prisma.demo.create({
      data: {
        projectId,
        demoDate: new Date(demoDate),
        demoNotes,
        feedback,
        attendees: attendees || [],
        conductedBy,
      },
      include: {
        conductor: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })

    // Create activity log
    await prisma.projectActivity.create({
      data: {
        projectId,
        userId: conductedBy,
        activityType: 'demo',
        description: `Demo conducted on ${new Date(demoDate).toLocaleDateString()}`,
        metadata: {
          demoId: demo.id,
          attendees,
        },
      },
    })

    return NextResponse.json(demo, { status: 201 })
  } catch (error) {
    console.error('Error creating demo:', error)
    return NextResponse.json({ error: 'Failed to create demo' }, { status: 500 })
  }
}
