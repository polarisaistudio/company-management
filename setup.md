# Quick Setup Guide

## Step 1: Database Setup

You need PostgreSQL installed. If you don't have it:

**macOS (using Homebrew):**
```bash
brew install postgresql@16
brew services start postgresql@16
```

**Create Database:**
```bash
createdb company_management
```

## Step 2: Update Environment Variables

Edit `.env.local` with your actual database credentials:

```env
# If using local PostgreSQL with default settings:
DATABASE_URL="postgresql://xinwang@localhost:5432/company_management?schema=public"

# Or with username/password:
DATABASE_URL="postgresql://username:password@localhost:5432/company_management?schema=public"

# Generate a secure secret (run: openssl rand -base64 32)
NEXTAUTH_SECRET="replace-with-generated-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Step 3: Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This creates all the database tables.

## Step 4: Create Initial Admin User

Run Prisma Studio to add your first user:
```bash
npx prisma studio
```

1. Open http://localhost:5555
2. Click on "User" table
3. Click "Add record"
4. Fill in:
   - email: your-email@example.com
   - name: Your Name
   - role: admin
   - password: (you'll need to hash this - see below)

**To hash a password:**
```bash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('your-password', 10));"
```

## Step 5: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Quick Test Data

After creating your admin user, you can test by:

1. Creating a client
2. Creating a project for that client
3. Updating project status
4. Recording payments

## Troubleshooting

**"Cannot connect to database"**
- Make sure PostgreSQL is running: `brew services list`
- Check your DATABASE_URL in .env.local
- Verify database exists: `psql -l`

**"Prisma Client not generated"**
```bash
npx prisma generate
```

**Port 3000 already in use**
```bash
# Use a different port
PORT=3001 npm run dev
```
