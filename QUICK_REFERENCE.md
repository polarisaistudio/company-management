# Quick Reference Guide

## Setup (First Time Only)

```bash
# 1. Make sure PostgreSQL is running
brew services start postgresql@16

# 2. Create database
createdb company_management

# 3. Update .env.local with your database credentials

# 4. Run migrations
npm run db:migrate

# 5. Seed sample data (optional)
npm run db:seed

# 6. Start server
npm run dev
```

Visit: http://localhost:3000

## Daily Commands

```bash
# Start development server
npm run dev

# View/edit database
npm run db:studio

# Add sample data
npm run db:seed
```

## Project Status Flow

```
Reaching Out → Discussion → Contract Pending → Contract Signed
→ In Progress → Demo → Closed
```

## Payment Status (Auto-calculated)

- **Pending** = $0 paid
- **Partial** = Some payment received
- **Paid** = Fully paid

## User Roles

- **Admin** - Full access
- **Sales** - Clients, projects, payments
- **Developer** - Assigned projects

## Sample Login Credentials

After running `npm run db:seed`:

- Admin: admin@company.com / admin123
- Sales: sales@company.com / sales123
- Developer: dev@company.com / dev123

## Project Types

- AI_SYSTEM
- WEBSITE
- MOBILE_APP
- CRM
- DATA_MANAGEMENT
- OTHER

## Priority Levels

- CRITICAL
- HIGH
- MEDIUM
- LOW

## API Endpoints

### Projects
- `GET /api/projects` - List all
- `POST /api/projects` - Create
- `GET /api/projects/[id]` - Get one
- `PATCH /api/projects/[id]` - Update
- `DELETE /api/projects/[id]` - Delete

### Clients
- `GET /api/clients` - List all
- `POST /api/clients` - Create
- `GET /api/clients/[id]` - Get one
- `PATCH /api/clients/[id]` - Update

### Others
- `POST /api/payments` - Record payment
- `POST /api/demos` - Record demo
- `POST /api/requirements` - Add requirement
- `GET /api/users` - List users
- `POST /api/users` - Create user

## File Structure

```
app/
  ├── api/              → API endpoints
  ├── components/       → Reusable UI
  ├── dashboard/        → Dashboard page
  ├── projects/         → Projects pages
  └── lib/              → Utilities

prisma/
  ├── schema.prisma     → Database schema
  └── seed.ts           → Sample data
```

## Troubleshooting

**Can't connect to database?**
```bash
brew services restart postgresql@16
```

**Prisma errors?**
```bash
npm run db:generate
```

**Port 3000 in use?**
```bash
PORT=3001 npm run dev
```

**Reset everything?**
```bash
npx prisma migrate reset
npm run db:seed
```

## Next Steps Checklist

- [ ] Set up PostgreSQL
- [ ] Configure .env.local
- [ ] Run migrations
- [ ] Seed data
- [ ] Start dev server
- [ ] Explore dashboard
- [ ] Create first real project
- [ ] Add authentication
- [ ] Deploy to production

## Production Deployment

Ready for deployment to:
- Vercel (recommended)
- Railway
- Render
- DigitalOcean
- AWS

See Next.js deployment docs: https://nextjs.org/docs/deployment

## Need Help?

1. Check GETTING_STARTED.md
2. Review SYSTEM_OVERVIEW.md
3. Read README.md
4. Open Prisma Studio: `npm run db:studio`

---

Quick Reference v1.0
