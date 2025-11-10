# Company Management System

A comprehensive project management system for an AI consulting company to track sales, client requirements, contracts, development status, demos, and payments.

## Features

- **Project Tracking**: Manage projects through all phases from initial outreach to completion
- **Client Management**: Store and manage client information
- **Team Management**: Track sales team and developer assignments
- **Workflow Stages**:
  - Reaching Out
  - Discussion
  - Contract Pending
  - Contract Signed
  - In Progress
  - Demo
  - Closed
  - Cancelled
- **Payment Tracking**: Monitor payment status (Pending/Partial/Paid)
- **Requirements Management**: Track client requirements with priorities
- **Demo Tracking**: Record demo sessions and feedback
- **Activity Logging**: Comprehensive activity log for all project changes
- **Dashboard**: Overview of all projects and their status

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (ready to configure)

## Project Structure

```
company-management/
├── app/
│   ├── api/              # API routes
│   │   ├── projects/     # Project CRUD operations
│   │   ├── clients/      # Client management
│   │   ├── users/        # User management
│   │   ├── payments/     # Payment tracking
│   │   ├── demos/        # Demo management
│   │   └── requirements/ # Requirements tracking
│   ├── components/       # Reusable components
│   ├── dashboard/        # Dashboard page
│   ├── projects/         # Projects pages
│   ├── clients/          # Clients pages
│   └── lib/              # Utility functions
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up PostgreSQL Database

Make sure you have PostgreSQL installed and running. Create a new database:

```bash
createdb company_management
```

Or using psql:
```sql
CREATE DATABASE company_management;
```

### 3. Configure Environment Variables

Update the `.env.local` file with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/company_management?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will create all the necessary tables in your database.

### 5. (Optional) Seed Initial Data

You can create an initial admin user:

```bash
npx prisma studio
```

Then manually create a user with:
- Email: admin@example.com
- Password: (use bcrypt to hash a password)
- Name: Admin
- Role: admin

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

### Main Tables

- **Users**: Team members (admin, sales, developers)
- **Clients**: Client companies and contact information
- **Projects**: Main project tracking with status and payment info
- **Requirements**: Client requirements linked to projects
- **Payments**: Payment records
- **Demos**: Demo session records
- **ProjectActivities**: Activity log for audit trail

### Project Status Flow

1. **Reaching Out** - Initial contact with potential client
2. **Discussion** - Active discussions about project requirements
3. **Contract Pending** - Contract being prepared or negotiated
4. **Contract Signed** - Contract signed, ready to start work
5. **In Progress** - Development work is ongoing
6. **Demo** - Demonstration phase (can cycle back to in_progress)
7. **Closed** - Project successfully completed
8. **Cancelled** - Project cancelled

### Payment Status

- **Pending** - No payment received yet
- **Partial** - Some payment received
- **Paid** - Fully paid

## API Endpoints

### Projects
- `GET /api/projects` - List all projects (with filters)
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project details
- `PATCH /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Clients
- `GET /api/clients` - List all clients
- `POST /api/clients` - Create new client
- `GET /api/clients/[id]` - Get client details
- `PATCH /api/clients/[id]` - Update client
- `DELETE /api/clients/[id]` - Delete client

### Users
- `GET /api/users` - List all users
- `POST /api/users` - Create new user

### Payments
- `POST /api/payments` - Record new payment

### Demos
- `POST /api/demos` - Record new demo

### Requirements
- `POST /api/requirements` - Add new requirement

## Usage

### Creating a New Project

1. Navigate to Projects page
2. Click "New Project"
3. Fill in project details (client, name, type, estimated value)
4. Assign sales person and developers
5. Submit to create

### Updating Project Status

1. Open project details
2. Update status through the UI
3. System automatically logs status changes

### Recording Payments

1. Open project details
2. Go to Payments tab
3. Add payment information
4. System automatically updates payment status and amount paid

### Adding Requirements

1. Open project details
2. Go to Requirements tab
3. Add requirement with priority
4. Track status as work progresses

## Development

### Database Management

View and edit database with Prisma Studio:
```bash
npx prisma studio
```

### Update Database Schema

After modifying `prisma/schema.prisma`:
```bash
npx prisma migrate dev --name your_migration_name
```

### Generate Prisma Client

```bash
npx prisma generate
```

## Next Steps

- [ ] Implement user authentication with NextAuth.js
- [ ] Add user permissions and role-based access control
- [ ] Add project creation and editing forms
- [ ] Add client creation and editing forms
- [ ] Implement file upload for contracts and documents
- [ ] Add email notifications for status changes
- [ ] Create reports and analytics
- [ ] Add export functionality (PDF, Excel)
- [ ] Implement real-time updates with WebSockets

## License

Private - Internal Use Only
