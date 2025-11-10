import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/db'
import { ProjectStatus, PaymentStatus } from '@prisma/client'

// GET single project
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        client: true,
        salesPerson: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        assignedDevelopers: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        requirements: {
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            createdBy: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        payments: {
          orderBy: {
            paymentDate: 'desc',
          },
          include: {
            recordedBy: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        demos: {
          orderBy: {
            demoDate: 'desc',
          },
          include: {
            conductor: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        activities: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 20,
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    })

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 })
  }
}

// PATCH update project
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const {
      projectName,
      description,
      status,
      estimatedValue,
      actualValue,
      paymentStatus,
      assignedDeveloperIds,
      contractDate,
      startDate,
      estimatedCompletionDate,
      actualCompletionDate,
      userId, // User making the update
    } = body

    // Get current project to track changes
    const currentProject = await prisma.project.findUnique({
      where: { id },
    })

    if (!currentProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const updateData: any = {
      ...(projectName && { projectName }),
      ...(description !== undefined && { description }),
      ...(status && { status: status as ProjectStatus }),
      ...(estimatedValue !== undefined && {
        estimatedValue: estimatedValue ? parseFloat(estimatedValue) : null,
      }),
      ...(actualValue !== undefined && {
        actualValue: actualValue ? parseFloat(actualValue) : null,
      }),
      ...(paymentStatus && { paymentStatus: paymentStatus as PaymentStatus }),
      ...(contractDate !== undefined && {
        contractDate: contractDate ? new Date(contractDate) : null,
      }),
      ...(startDate !== undefined && {
        startDate: startDate ? new Date(startDate) : null,
      }),
      ...(estimatedCompletionDate !== undefined && {
        estimatedCompletionDate: estimatedCompletionDate
          ? new Date(estimatedCompletionDate)
          : null,
      }),
      ...(actualCompletionDate !== undefined && {
        actualCompletionDate: actualCompletionDate
          ? new Date(actualCompletionDate)
          : null,
      }),
    }

    // Handle developer assignment
    if (assignedDeveloperIds !== undefined) {
      updateData.assignedDevelopers = {
        set: assignedDeveloperIds.map((devId: string) => ({ id: devId })),
      }
    }

    const project = await prisma.project.update({
      where: { id },
      data: updateData,
      include: {
        client: true,
        salesPerson: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        assignedDevelopers: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    // Create activity log for significant changes
    if (userId) {
      if (status && status !== currentProject.status) {
        await prisma.projectActivity.create({
          data: {
            projectId: id,
            userId,
            activityType: 'status_change',
            description: `Status changed from ${currentProject.status} to ${status}`,
            metadata: {
              previousStatus: currentProject.status,
              newStatus: status,
            },
          },
        })
      }

      if (paymentStatus && paymentStatus !== currentProject.paymentStatus) {
        await prisma.projectActivity.create({
          data: {
            projectId: id,
            userId,
            activityType: 'payment_update',
            description: `Payment status changed from ${currentProject.paymentStatus} to ${paymentStatus}`,
            metadata: {
              previousStatus: currentProject.paymentStatus,
              newStatus: paymentStatus,
            },
          },
        })
      }
    }

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

// DELETE project
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.project.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
