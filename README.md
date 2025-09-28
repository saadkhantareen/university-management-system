# University Management System

A comprehensive University Management System built with Next.js 14, TypeScript, Tailwind CSS, and PostgreSQL. This system provides role-based dashboards for Students, Teachers, and Administrators.

## 🚀 Features

### For Students
- **Dashboard**: Overview of courses, assignments, grades, and attendance
- **Course Management**: View enrolled courses and track progress
- **Assignment Submission**: Submit assignments with file uploads
- **Grade Tracking**: View grades and calculate GPA/CGPA
- **Attendance Monitoring**: Track attendance percentage
- **Resources Access**: Download course materials and resources

### For Teachers
- **Dashboard**: Manage sections, view student analytics
- **Attendance Management**: Take and update attendance with bulk operations
- **Assignment Creation**: Create assignments with rubrics and deadlines
- **Grading System**: Grade assignments and enter exam marks
- **Resource Upload**: Upload course materials for students
- **Class Analytics**: View performance analytics and reports

### For Administrators
- **User Management**: Create and manage student/teacher accounts
- **Course Management**: CRUD operations for courses and sections
- **Department Management**: Manage departments and academic structure
- **System Reports**: Generate institutional reports and analytics
- **Academic Calendar**: Manage semester dates and academic events

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI primitives
- **Authentication**: NextAuth.js with JWT
- **Database**: PostgreSQL with Prisma ORM
- **Form Handling**: React Hook Form + Zod validation
- **Data Visualization**: Recharts
- **File Upload**: AWS S3 or Cloudinary integration
- **State Management**: React Query (TanStack Query)

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **PostgreSQL** database
- **npm** or **yarn** package manager

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd university-management-system
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and add the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/university_db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here"

# File Upload (choose one)
# AWS S3
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET_NAME="your-bucket-name"

# Cloudinary (alternative)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

### 4. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# (Optional) Seed the database
npm run db:seed
```

### 5. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Authentication routes
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── student/
│   │   ├── teacher/
│   │   └── admin/
│   ├── api/               # API routes
│   └── globals.css
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── dashboard/        # Dashboard-specific components
│   ├── forms/            # Form components
│   └── tables/           # Data table components
├── lib/                  # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Database connection
│   └── utils.ts          # Helper functions
├── types/                # TypeScript type definitions
└── middleware.ts         # Route protection middleware
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

## 🗄️ Database Schema

The system uses a comprehensive database schema with the following main entities:

- **Users** - Base user information
- **Students** - Student-specific data
- **Teachers** - Teacher-specific data
- **Courses** - Course information
- **Sections** - Course sections with schedules
- **Enrollments** - Student course enrollments
- **Attendance** - Attendance records
- **Assignments** - Assignment details
- **Submissions** - Student submissions
- **Grades** - Grade records
- **Resources** - Course materials
- **Announcements** - System announcements

## 🔐 Authentication & Authorization

The system implements role-based access control with three main roles:

- **STUDENT** - Access to student features only
- **TEACHER** - Access to teacher features only  
- **ADMIN** - Full system access

Route protection is handled by Next.js middleware that checks user roles and redirects unauthorized users.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Railway
- Render
- AWS
- DigitalOcean
- Heroku

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- Real-time notifications using WebSockets
- Mobile app using React Native
- Advanced analytics and reporting
- Integration with external learning management systems
- Video conferencing integration
- Automated grading system
- Parent portal for student guardians

---

**Note**: This is a demo application. For production use, ensure proper security audits, testing, and compliance with educational data privacy regulations.
