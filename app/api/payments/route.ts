import { NextResponse } from 'next/server'
import { prisma } from '@/app/lib/db'
import { PaymentStatus } from '@prisma/client'

// POST create new payment
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      projectId,
      amount,
      paymentDate,
      paymentMethod,
      notes,
      recordedById,
    } = body

    // Validate required fields
    if (!projectId || !amount || !paymentDate || !recordedById) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        projectId,
        amount: parseFloat(amount),
        paymentDate: new Date(paymentDate),
        paymentMethod,
        notes,
        recordedById,
      },
      include: {
        recordedBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })

    // Update project payment status
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        payments: true,
      },
    })

    if (project) {
      const totalPaid = project.payments.reduce(
        (sum, p) => sum + Number(p.amount),
        0
      )
      const estimatedValue = Number(project.estimatedValue || 0)
      const actualValue = Number(project.actualValue || estimatedValue)

      let newPaymentStatus: PaymentStatus = 'pending'
      if (totalPaid >= actualValue && actualValue > 0) {
        newPaymentStatus = 'paid'
      } else if (totalPaid > 0) {
        newPaymentStatus = 'partial'
      }

      await prisma.project.update({
        where: { id: projectId },
        data: {
          paymentAmountPaid: totalPaid,
          paymentStatus: newPaymentStatus,
        },
      })

      // Create activity log
      await prisma.projectActivity.create({
        data: {
          projectId,
          userId: recordedById,
          activityType: 'payment_update',
          description: `Payment received: $${amount}`,
          metadata: {
            paymentId: payment.id,
            amount,
            totalPaid,
            paymentStatus: newPaymentStatus,
          },
        },
      })
    }

    return NextResponse.json(payment, { status: 201 })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json({ error: 'Failed to create payment' }, { status: 500 })
  }
}
