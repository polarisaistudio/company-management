# Getting Started with Company Management System

This guide will walk you through setting up and using your new project management system.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- A code editor (VS Code recommended)

## Installation Steps

### 1. Dependencies are already installed

The required npm packages are already installed. If you need to reinstall:
```bash
npm install
```

### 2. Set Up PostgreSQL Database

**Check if PostgreSQL is running:**
```bash
# macOS
brew services list | grep postgresql

# If not installed
brew install postgresql@16
brew services start postgresql@16
```

**Create the database:**
```bash
createdb company_management
```

### 3. Configure Environment Variables

The `.env.local` file is already created. Update it with your database credentials:

```env
# Update this line with your actual username (probably 'xinwang' for your Mac)
DATABASE_URL="postgresql://xinwang@localhost:5432/company_management?schema=public"

# Generate a secret key (run this command and paste the output):
# openssl rand -base64 32
NEXTAUTH_SECRET="your-generated-secret-here"

NEXTAUTH_URL="http://localhost:3000"
```

### 4. Initialize Database

Run Prisma migrations to create all tables:
```bash
npm run db:migrate
```

When prompted for a migration name, you can use: `init`

### 5. Seed Sample Data (Optional but Recommended)

To get started quickly with sample data:
```bash
npm run db:seed
```

This creates:
- **3 Users**:
  - Admin: admin@company.com / admin123
  - Sales: sales@company.com / sales123
  - Developer: dev@company.com / dev123
- **2 Sample Clients** (TechStart Inc, RetailCo)
- **2 Sample Projects** with requirements, payments, and demos

### 6. Start the Development Server

```bash
npm run dev
```

Open your browser to: http://localhost:3000

You'll be redirected to the dashboard!

## First Steps After Installation

### Explore the Dashboard

1. Navigate to http://localhost:3000/dashboard
2. You'll see:
   - Total projects count
   - Projects in progress
   - Pending payments
   - Closed projects
   - Recent projects list

### Navigate the System

**Main Navigation:**
- **Dashboard** - Overview of all projects and stats
- **Projects** - Full project list with filters
- **Clients** - Client management
- **Team** - Team member management

### Create Your First Project

1. Go to **Projects** page
2. Click **"+ New Project"** button
3. You'll need to:
   - Select a client (create one first if needed)
   - Enter project name
   - Select project type (AI System, Website, Mobile App, CRM, etc.)
   - Set estimated value
   - Assign sales person
   - Optionally assign developers

### Update Project Status

1. Click on any project to view details
2. The status can be updated through the workflow:
   - Reaching Out → Discussion → Contract Pending → Contract Signed
   - → In Progress → Demo → Closed

### Record a Payment

1. Open a project
2. Go to "Payments" tab
3. Click "Add Payment"
4. Enter:
   - Amount
   - Payment date
   - Payment method
   - Notes (optional)
5. System automatically updates:
   - Total amount paid
   - Payment status (Pending/Partial/Paid)

### Add Requirements

1. Open a project
2. Go to "Requirements" tab
3. Add requirements with:
   - Description
   - Priority (Low/Medium/High/Critical)
   - Status (Pending/Approved/In Progress/Completed)

## Useful Commands

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm run start              # Start production server

# Database Management
npm run db:migrate         # Run database migrations
npm run db:seed            # Seed sample data
npm run db:studio          # Open Prisma Studio (database GUI)
npm run db:push            # Push schema changes without migration
npm run db:generate        # Generate Prisma Client

# Code Quality
npm run lint               # Run ESLint
```

## Database Management with Prisma Studio

The easiest way to view and edit your database:

```bash
npm run db:studio
```

This opens a web interface at http://localhost:5555 where you can:
- View all tables and data
- Add/edit/delete records
- Run queries
- Export data

## Project Structure Overview

```
company-management/
├── app/
│   ├── api/                    # API endpoints
│   │   ├── projects/           # Project CRUD
│   │   ├── clients/            # Client management
│   │   ├── users/              # User management
│   │   ├── payments/           # Payment tracking
│   │   ├── demos/              # Demo records
│   │   └── requirements/       # Requirements
│   ├── components/             # Reusable React components
│   │   ├── Navbar.tsx         # Navigation bar
│   │   └── StatusBadge.tsx    # Status display component
│   ├── dashboard/              # Dashboard page
│   ├── projects/               # Projects pages
│   │   ├── page.tsx           # Projects list
│   │   └── [id]/page.tsx      # Project detail
│   ├── lib/                    # Utility functions
│   │   ├── db.ts              # Prisma client
│   │   └── auth.ts            # Authentication helpers
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home (redirects to dashboard)
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Seed data script
├── public/                     # Static files
├── .env.local                  # Environment variables
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind CSS config
└── next.config.ts              # Next.js config
```

## Understanding the Data Model

### Project Lifecycle

1. **Reaching Out** - Sales team contacts potential client
2. **Discussion** - Active discussions about requirements
3. **Contract Pending** - Preparing/negotiating contract
4. **Contract Signed** - Ready to start work
5. **In Progress** - Development ongoing
6. **Demo** - Showing progress to client
7. **Closed** - Project completed
8. **Cancelled** - Project cancelled

### Payment Tracking

The system automatically calculates payment status:
- **Pending** - No payments yet
- **Partial** - Some payment received (< total value)
- **Paid** - Fully paid (>= total value)

### Team Roles

- **Admin** - Full access to everything
- **Sales** - Create clients, projects, record payments
- **Developer** - Work on assigned projects, update progress

## Customization Tips

### Change Color Scheme

Edit `tailwind.config.ts` to customize colors:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // ...
    }
  }
}
```

### Add New Project Types

Edit `prisma/schema.prisma`:
```prisma
enum ProjectType {
  AI_SYSTEM
  WEBSITE
  MOBILE_APP
  CRM
  DATA_MANAGEMENT
  YOUR_NEW_TYPE  // Add here
  OTHER
}
```

Then run: `npm run db:migrate`

### Modify Project Status Flow

Edit the `ProjectStatus` enum in `prisma/schema.prisma`:
```prisma
enum ProjectStatus {
  reaching_out
  discussion
  // Add or modify statuses here
  closed
  cancelled
}
```

## Common Issues & Solutions

### Database Connection Error

```
Error: P1001: Can't reach database server
```

**Solution:**
1. Check if PostgreSQL is running: `brew services list`
2. Verify DATABASE_URL in `.env.local`
3. Test connection: `psql -d company_management`

### Prisma Client Not Generated

```
Error: Cannot find module '@prisma/client'
```

**Solution:**
```bash
npm run db:generate
```

### Migration Failed

**Solution:**
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or push schema without migration
npm run db:push
```

### Port Already in Use

```
Error: Port 3000 is already in use
```

**Solution:**
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

## Next Steps

Now that your system is set up, you might want to:

1. **Add Authentication** - Implement NextAuth.js for user login
2. **Create Forms** - Add forms for creating/editing projects and clients
3. **Add Reports** - Create analytics and reporting pages
4. **Email Notifications** - Set up email alerts for status changes
5. **File Uploads** - Add contract and document storage
6. **Export Features** - Add PDF/Excel export for reports

## Need Help?

- Check the main README.md for API documentation
- Review the database schema in `database-schema.md`
- Open Prisma Studio to inspect your data: `npm run db:studio`
- Check Next.js docs: https://nextjs.org/docs
- Check Prisma docs: https://www.prisma.io/docs

## Sample Login Credentials

If you ran the seed script (`npm run db:seed`), you can use these credentials:

- **Admin**: admin@company.com / admin123
- **Sales**: sales@company.com / sales123
- **Developer**: dev@company.com / dev123

Note: Authentication is not yet implemented in the UI, but the user system is ready!

---

Happy managing! 🚀
