# University Management System - Project Context

## Goals
- Build comprehensive university management system with role-based dashboards
- Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Prisma + PostgreSQL + NextAuth.js
- Support Students, Teachers, and Administrators with separate functionalities

## Completed

### Authentication & Core Setup
- NextAuth.js authentication system with role-based routing
- Database schema with 13 tables (Users, Students, Teachers, Courses, Sections, Enrollments, etc.)
- Prisma ORM setup with PostgreSQL database
- Role-based middleware for protecting routes
- Database seeding with sample data

### UI Framework & Components
- Tailwind CSS + shadcn/ui component system
- Dashboard layouts with sidebar navigation
- Responsive design across all components
- Toast notifications and loading states

### Student Portal (Complete)
- Dashboard with course overview and stats
- My Courses page with progress tracking
- Weekly Schedule with visual timetable
- Assignments tracking with submission status
- Attendance monitoring with percentage calculations
- Grades display with GPA calculations
- Course Resources with file management
- Announcements with priority filtering
- Profile management with academic progress

### Admin Panel - User Management (Complete & Functional)
- **FULLY FUNCTIONAL** user management with real database operations
- Add users with role-specific forms (Student/Teacher/Admin)
- Edit users with pre-populated data
- Delete users with confirmation dialogs
- Real-time search and filtering by role/status
- Pagination for large datasets
- Live statistics dashboard
- Complete CRUD API routes with security

## Important Decisions
- Use NextAuth.js with JWT tokens for session management
- Implement role-based routing with middleware
- Use Prisma ORM for type-safe database operations
- Use shadcn/ui for consistent component library
- Environment variable `.env` instead of `.env.local` (Windows compatibility)
- Separate API routes for each major feature area

## Technical Implementation Details

### API Routes Structure
- `/api/auth/*` - NextAuth.js authentication
- `/api/admin/users/*` - User management CRUD operations
- `/api/dashboard/student/stats` - Student dashboard metrics
- `/api/students` - Student data operations
- `/api/courses` - Course data operations

### Database Schema Highlights
- User → Student/Teacher relationship with cascade deletes
- Course → Section → Enrollment system
- Attendance, Assignment, and Grade tracking
- Announcement system with target audiences

## Current Status
- **Admin User Management**: 100% functional with real database integration
- **Student Portal**: 100% complete with mock data (ready for API integration)
- **Development Server**: Running on http://localhost:3001

## Pending
- Teacher dashboard and functionalities
- Remaining admin pages (courses, departments, calendar, reports, announcements, settings)
- API integration for student portal (replace mock data with real database calls)
- File upload functionality for assignments and resources
- Real-time notifications system
- Advanced reporting and analytics

## Known Issues
- Minor ESLint configuration warning (non-blocking)
- Student portal uses mock data (needs API integration)

## Next Priorities
1. Make remaining admin pages functional (courses, departments, etc.)
2. Build teacher dashboard and tools
3. Connect student portal to real database APIs
4. Implement file upload system
