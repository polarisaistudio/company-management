import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/db'
import { Priority, RequirementStatus } from '@prisma/client'

// POST create new requirement
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      projectId,
      description,
      priority,
      status,
      createdById,
    } = body

    // Validate required fields
    if (!projectId || !description || !createdById) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const requirement = await prisma.requirement.create({
      data: {
        projectId,
        description,
        priority: (priority as Priority) || 'medium',
        status: (status as RequirementStatus) || 'pending',
        createdById,
      },
      include: {
        createdBy: {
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
        userId: createdById,
        activityType: 'requirement_added',
        description: `New requirement added: ${description.substring(0, 50)}...`,
        metadata: {
          requirementId: requirement.id,
          priority,
        },
      },
    })

    return NextResponse.json(requirement, { status: 201 })
  } catch (error) {
    console.error('Error creating requirement:', error)
    return NextResponse.json({ error: 'Failed to create requirement' }, { status: 500 })
  }
}
