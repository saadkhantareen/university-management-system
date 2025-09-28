# Development Setup Guide

This guide will help you set up the University Management System for development.

## Prerequisites Installation

### 1. Install Node.js

**Windows:**
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer and follow the setup wizard
3. Verify installation: Open PowerShell and run:
   ```powershell
   node --version
   npm --version
   ```

**macOS:**
```bash
# Using Homebrew
brew install node

# Or download from nodejs.org
```

**Linux (Ubuntu/Debian):**
```bash
# Using NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

### 2. Install PostgreSQL

**Windows:**
1. Download PostgreSQL from [postgresql.org](https://www.postgresql.org/download/)
2. Run the installer
3. Remember the password you set for the `postgres` user
4. Add PostgreSQL to your PATH if not done automatically

**macOS:**
```bash
# Using Homebrew
brew install postgresql
brew services start postgresql

# Create a database user
createuser -s postgres
```

**Linux (Ubuntu/Debian):**
```bash
# Install PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create a database user
sudo -u postgres createuser --interactive
```

### 3. Database Setup

1. **Create Database:**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE university_db;
   
   # Create user (optional)
   CREATE USER university_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE university_db TO university_user;
   
   # Exit
   \q
   ```

2. **Get Database URL:**
   Your `DATABASE_URL` should look like:
   ```
   postgresql://postgres:your_password@localhost:5432/university_db
   ```

## Project Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd university-management-system

# Install dependencies
npm install
```

### 2. Environment Configuration

Create `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/university_db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-min-32-characters-long"

# File Upload (optional for now)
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

**Generate NEXTAUTH_SECRET:**
```bash
# Option 1: Use OpenSSL
openssl rand -base64 32

# Option 2: Use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push database schema to PostgreSQL
npx prisma db push

# Seed the database with sample data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Sample Login Credentials

After seeding the database, you can use these credentials:

### Admin
- Email: `admin@university.edu`
- Password: `password123`

### Teacher
- Email: `john.smith@university.edu`
- Password: `password123`

### Student
- Email: `alice.wilson@student.university.edu`
- Password: `password123`

## Development Tools

### 1. Database Management

**Prisma Studio (Recommended):**
```bash
npx prisma studio
```
Opens a web interface at `http://localhost:5555` to view and edit your database.

**pgAdmin (Alternative):**
1. Download from [pgadmin.org](https://www.pgadmin.org/)
2. Install and connect to your PostgreSQL instance

### 2. Code Editor Setup

**VS Code Extensions:**
- Prisma (syntax highlighting for schema files)
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- TypeScript Importer

**VS Code Settings (`.vscode/settings.json`):**
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.suggest.autoImports": true,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Troubleshooting

### Common Issues

1. **Database Connection Error:**
   - Verify PostgreSQL is running
   - Check your `DATABASE_URL` in `.env.local`
   - Ensure the database exists

2. **Prisma Client Not Found:**
   ```bash
   npx prisma generate
   ```

3. **Port 3000 Already in Use:**
   ```bash
   # Use a different port
   npm run dev -- -p 3001
   ```

4. **TypeScript Errors:**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run dev
   ```

### Database Reset

If you need to reset your database:

```bash
# Reset database and apply schema
npx prisma db push --force-reset

# Re-seed the database
npm run db:seed
```

## File Upload Setup (Optional)

### AWS S3 Setup

1. Create an AWS account
2. Create an S3 bucket
3. Create IAM user with S3 permissions
4. Add credentials to `.env.local`

### Cloudinary Setup

1. Create a Cloudinary account
2. Get your cloud name, API key, and secret
3. Add credentials to `.env.local`

## Production Deployment

### Environment Variables for Production

Ensure all environment variables are properly set in your production environment:

- `DATABASE_URL` - Production PostgreSQL URL
- `NEXTAUTH_URL` - Your production domain
- `NEXTAUTH_SECRET` - Strong secret key
- File upload credentials (if using)

### Database Migration

For production, use migrations instead of `db push`:

```bash
# Create migration
npx prisma migrate dev --name init

# Deploy to production
npx prisma migrate deploy
```

## Need Help?

1. Check the main [README.md](README.md) for general information
2. Review [Next.js documentation](https://nextjs.org/docs)
3. Check [Prisma documentation](https://www.prisma.io/docs)
4. Open an issue in the repository
