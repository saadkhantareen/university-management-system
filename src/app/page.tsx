import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { GraduationCap, Users, BookOpen, BarChart3 } from 'lucide-react'

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  if (session) {
    // Redirect to appropriate dashboard based on role
    switch (session.user.role) {
      case 'STUDENT':
        redirect('/student')
      case 'TEACHER':
        redirect('/teacher')
      case 'ADMIN':
        redirect('/admin')
      default:
        redirect('/login')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-blue-600 rounded-full">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            University Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A comprehensive platform for managing university operations, connecting students, teachers, and administrators.
          </p>
          <div className="space-x-4">
            <Button asChild size="lg">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto p-3 bg-green-100 rounded-full w-fit mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>For Students</CardTitle>
              <CardDescription>
                Access courses, submit assignments, view grades, and track academic progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Course enrollment and management</li>
                <li>• Assignment submission portal</li>
                <li>• Grade tracking and GPA calculation</li>
                <li>• Attendance monitoring</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto p-3 bg-blue-100 rounded-full w-fit mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>For Teachers</CardTitle>
              <CardDescription>
                Manage courses, track attendance, grade assignments, and communicate with students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Course and section management</li>
                <li>• Attendance tracking tools</li>
                <li>• Assignment and quiz creation</li>
                <li>• Grade management system</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto p-3 bg-purple-100 rounded-full w-fit mb-4">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>For Administrators</CardTitle>
              <CardDescription>
                Oversee university operations, manage users, and generate comprehensive reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• User and role management</li>
                <li>• Course and department oversight</li>
                <li>• System-wide analytics</li>
                <li>• Academic calendar management</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          <p>&copy; 2024 University Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
