import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/db'
import { ProjectType, ProjectStatus, PaymentStatus } from '@prisma/client'

// GET all projects
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const salesPersonId = searchParams.get('salesPersonId')
    const clientId = searchParams.get('clientId')

    const where: any = {}
    if (status) where.status = status
    if (salesPersonId) where.salesPersonId = salesPersonId
    if (clientId) where.clientId = clientId

    const projects = await prisma.project.findMany({
      where,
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
        requirements: true,
        payments: true,
        demos: {
          orderBy: {
            demoDate: 'desc',
          },
          take: 1,
        },
        _count: {
          select: {
            requirements: true,
            payments: true,
            demos: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

// POST create new project
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      clientId,
      projectName,
      projectType,
      description,
      status,
      estimatedValue,
      salesPersonId,
      assignedDeveloperIds,
      estimatedCompletionDate,
    } = body

    // Validate required fields
    if (!clientId || !projectName || !projectType || !salesPersonId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const project = await prisma.project.create({
      data: {
        clientId,
        projectName,
        projectType: projectType as ProjectType,
        description,
        status: (status as ProjectStatus) || 'reaching_out',
        estimatedValue: estimatedValue ? parseFloat(estimatedValue) : null,
        salesPersonId,
        estimatedCompletionDate: estimatedCompletionDate
          ? new Date(estimatedCompletionDate)
          : null,
        assignedDevelopers: assignedDeveloperIds
          ? {
              connect: assignedDeveloperIds.map((id: string) => ({ id })),
            }
          : undefined,
      },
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

    // Create activity log
    await prisma.projectActivity.create({
      data: {
        projectId: project.id,
        userId: salesPersonId,
        activityType: 'status_change',
        description: `Project created with status: ${project.status}`,
        metadata: {
          previousStatus: null,
          newStatus: project.status,
        },
      },
    })

    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
