# Company Management System - Database Schema

## Tables

### 1. Users
- id (UUID, Primary Key)
- email (String, Unique)
- password (String, Hashed)
- name (String)
- role (Enum: 'admin', 'sales', 'developer')
- created_at (Timestamp)
- updated_at (Timestamp)

### 2. Clients
- id (UUID, Primary Key)
- company_name (String)
- contact_person (String)
- email (String)
- phone (String)
- industry (String)
- notes (Text)
- created_by (UUID, Foreign Key → Users)
- created_at (Timestamp)
- updated_at (Timestamp)

### 3. Projects
- id (UUID, Primary Key)
- client_id (UUID, Foreign Key → Clients)
- project_name (String)
- project_type (Enum: 'AI System', 'Website', 'Mobile App', 'CRM', 'Data Management', 'Other')
- description (Text)
- status (Enum: 'reaching_out', 'discussion', 'contract_pending', 'contract_signed', 'in_progress', 'demo', 'closed', 'cancelled')
- estimated_value (Decimal)
- actual_value (Decimal)
- payment_status (Enum: 'pending', 'partial', 'paid')
- payment_amount_paid (Decimal)
- sales_person_id (UUID, Foreign Key → Users)
- assigned_developers (Array of UUIDs)
- contract_date (Date, Nullable)
- start_date (Date, Nullable)
- estimated_completion_date (Date, Nullable)
- actual_completion_date (Date, Nullable)
- created_at (Timestamp)
- updated_at (Timestamp)

### 4. Requirements
- id (UUID, Primary Key)
- project_id (UUID, Foreign Key → Projects)
- description (Text)
- priority (Enum: 'low', 'medium', 'high', 'critical')
- status (Enum: 'pending', 'approved', 'in_progress', 'completed')
- created_by (UUID, Foreign Key → Users)
- created_at (Timestamp)
- updated_at (Timestamp)

### 5. ProjectActivities
- id (UUID, Primary Key)
- project_id (UUID, Foreign Key → Projects)
- user_id (UUID, Foreign Key → Users)
- activity_type (Enum: 'status_change', 'payment_update', 'note', 'demo', 'meeting', 'requirement_added')
- description (Text)
- metadata (JSON)
- created_at (Timestamp)

### 6. Payments
- id (UUID, Primary Key)
- project_id (UUID, Foreign Key → Projects)
- amount (Decimal)
- payment_date (Date)
- payment_method (String)
- notes (Text)
- recorded_by (UUID, Foreign Key → Users)
- created_at (Timestamp)

### 7. Demos
- id (UUID, Primary Key)
- project_id (UUID, Foreign Key → Projects)
- demo_date (Date)
- demo_notes (Text)
- feedback (Text)
- attendees (Array of Strings)
- conducted_by (UUID, Foreign Key → Users)
- created_at (Timestamp)
- updated_at (Timestamp)

## Project Status Flow
1. **reaching_out** - Sales team initial contact
2. **discussion** - Active discussions with client
3. **contract_pending** - Contract being prepared/negotiated
4. **contract_signed** - Contract signed, ready to start
5. **in_progress** - Development work ongoing
6. **demo** - Demo phase (can cycle between demo and in_progress)
7. **closed** - Project completed successfully
8. **cancelled** - Project cancelled

## Payment Status
- **pending** - No payment received
- **partial** - Some payment received
- **paid** - Fully paid
