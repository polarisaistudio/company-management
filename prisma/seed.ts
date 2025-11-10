import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create users
  const adminPassword = await bcrypt.hash('admin123', 10)
  const salesPassword = await bcrypt.hash('sales123', 10)
  const devPassword = await bcrypt.hash('dev123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@company.com' },
    update: {},
    create: {
      email: 'admin@company.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'admin',
    },
  })

  const sales1 = await prisma.user.upsert({
    where: { email: 'sales@company.com' },
    update: {},
    create: {
      email: 'sales@company.com',
      password: salesPassword,
      name: 'John Sales',
      role: 'sales',
    },
  })

  const dev1 = await prisma.user.upsert({
    where: { email: 'dev@company.com' },
    update: {},
    create: {
      email: 'dev@company.com',
      password: devPassword,
      name: 'Jane Developer',
      role: 'developer',
    },
  })

  console.log('Created users:', { admin, sales1, dev1 })

  // Create clients
  const client1 = await prisma.client.create({
    data: {
      companyName: 'TechStart Inc',
      contactPerson: 'Bob Smith',
      email: 'bob@techstart.com',
      phone: '+1-555-0100',
      industry: 'Technology',
      notes: 'Looking for AI-powered CRM solution',
      createdById: sales1.id,
    },
  })

  const client2 = await prisma.client.create({
    data: {
      companyName: 'RetailCo',
      contactPerson: 'Alice Johnson',
      email: 'alice@retailco.com',
      phone: '+1-555-0101',
      industry: 'Retail',
      notes: 'Needs e-commerce website',
      createdById: sales1.id,
    },
  })

  console.log('Created clients:', { client1, client2 })

  // Create projects
  const project1 = await prisma.project.create({
    data: {
      clientId: client1.id,
      projectName: 'AI-Powered CRM System',
      projectType: 'CRM',
      description: 'Custom CRM with AI recommendations and automation',
      status: 'in_progress',
      estimatedValue: 50000,
      actualValue: 50000,
      paymentStatus: 'partial',
      paymentAmountPaid: 20000,
      salesPersonId: sales1.id,
      contractDate: new Date('2024-01-15'),
      startDate: new Date('2024-02-01'),
      estimatedCompletionDate: new Date('2024-06-01'),
      assignedDevelopers: {
        connect: [{ id: dev1.id }],
      },
    },
  })

  const project2 = await prisma.project.create({
    data: {
      clientId: client2.id,
      projectName: 'E-commerce Website',
      projectType: 'WEBSITE',
      description: 'Modern e-commerce platform with AI product recommendations',
      status: 'discussion',
      estimatedValue: 30000,
      paymentStatus: 'pending',
      salesPersonId: sales1.id,
    },
  })

  console.log('Created projects:', { project1, project2 })

  // Add requirements for project1
  await prisma.requirement.create({
    data: {
      projectId: project1.id,
      description: 'User authentication and role management',
      priority: 'high',
      status: 'completed',
      createdById: sales1.id,
    },
  })

  await prisma.requirement.create({
    data: {
      projectId: project1.id,
      description: 'AI-powered lead scoring system',
      priority: 'critical',
      status: 'in_progress',
      createdById: sales1.id,
    },
  })

  await prisma.requirement.create({
    data: {
      projectId: project1.id,
      description: 'Email integration with Gmail and Outlook',
      priority: 'medium',
      status: 'pending',
      createdById: sales1.id,
    },
  })

  // Add payment for project1
  await prisma.payment.create({
    data: {
      projectId: project1.id,
      amount: 20000,
      paymentDate: new Date('2024-02-01'),
      paymentMethod: 'Bank Transfer',
      notes: 'Initial payment - 40% upfront',
      recordedById: sales1.id,
    },
  })

  // Add demo for project1
  await prisma.demo.create({
    data: {
      projectId: project1.id,
      demoDate: new Date('2024-03-15'),
      demoNotes: 'Demonstrated user management and basic CRM features',
      feedback: 'Client is happy with progress. Requested some UI adjustments.',
      attendees: ['Bob Smith', 'Marketing Team'],
      conductedBy: dev1.id,
    },
  })

  // Add activity logs
  await prisma.projectActivity.create({
    data: {
      projectId: project1.id,
      userId: sales1.id,
      activityType: 'status_change',
      description: 'Project status changed to in_progress',
      metadata: {
        previousStatus: 'contract_signed',
        newStatus: 'in_progress',
      },
    },
  })

  await prisma.projectActivity.create({
    data: {
      projectId: project1.id,
      userId: sales1.id,
      activityType: 'payment_update',
      description: 'Payment received: $20,000',
      metadata: {
        amount: 20000,
      },
    },
  })

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error during seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
