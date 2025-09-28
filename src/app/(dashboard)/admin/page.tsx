'use client'

import { useSession } from 'next-auth/react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Users, 
  BookOpen, 
  GraduationCap,
  Building,
  TrendingUp,
  AlertTriangle,
  UserPlus,
  Settings,
  BarChart3,
  Calendar
} from 'lucide-react'
import Link from 'next/link'

// Mock data - replace with actual API calls
const mockStats = {
  totalStudents: 1245,
  totalTeachers: 78,
  totalCourses: 156,
  activeSections: 89,
  graduationRate: 87,
  departmentStats: [
    { department: 'Computer Science', count: 425 },
    { department: 'Engineering', count: 380 },
    { department: 'Business', count: 290 },
    { department: 'Arts & Sciences', count: 150 }
  ]
}

const mockRecentActivities = [
  {
    id: 1,
    type: 'user',
    message: 'New teacher registered: Dr. Sarah Johnson',
    time: '2 hours ago',
    department: 'Computer Science'
  },
  {
    id: 2,
    type: 'course',
    message: 'New course created: Advanced Machine Learning',
    time: '4 hours ago',
    department: 'Computer Science'
  },
  {
    id: 3,
    type: 'enrollment',
    message: '15 students enrolled in Web Development course',
    time: '6 hours ago',
    department: 'Computer Science'
  },
  {
    id: 4,
    type: 'system',
    message: 'System backup completed successfully',
    time: '8 hours ago',
    department: 'System'
  }
]

const mockSystemAlerts = [
  {
    id: 1,
    type: 'warning',
    title: 'Server Maintenance Scheduled',
    message: 'System maintenance is scheduled for this weekend',
    priority: 'medium' as const
  },
  {
    id: 2,
    type: 'info',
    title: 'New Semester Registration',
    message: 'Fall 2024 registration opens next week',
    priority: 'low' as const
  },
  {
    id: 3,
    type: 'error',
    title: 'Payment Gateway Issue',
    message: 'Some students reported payment processing errors',
    priority: 'high' as const
  }
]

const mockUpcomingEvents = [
  {
    id: 1,
    title: 'Faculty Meeting',
    date: '2024-01-20',
    time: '10:00 AM',
    location: 'Conference Room A'
  },
  {
    id: 2,
    title: 'New Student Orientation',
    date: '2024-01-25',
    time: '09:00 AM',
    location: 'Main Auditorium'
  },
  {
    id: 3,
    title: 'Semester End Exams Begin',
    date: '2024-02-01',
    time: 'All Day',
    location: 'Various Locations'
  }
]

export default function AdminDashboard() {
  const { data: session } = useSession()

  return (
    <DashboardLayout 
      title="Admin Dashboard" 
      description={`System Overview - Welcome, ${session?.user?.firstName}!`}
    >
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <StatCard
            title="Total Students"
            value={mockStats.totalStudents.toLocaleString()}
            icon={<GraduationCap className="h-4 w-4" />}
            description="Active enrollments"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Total Teachers"
            value={mockStats.totalTeachers}
            icon={<Users className="h-4 w-4" />}
            description="Faculty members"
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Total Courses"
            value={mockStats.totalCourses}
            icon={<BookOpen className="h-4 w-4" />}
            description="Available courses"
          />
          <StatCard
            title="Active Sections"
            value={mockStats.activeSections}
            icon={<Building className="h-4 w-4" />}
            description="This semester"
          />
          <StatCard
            title="Graduation Rate"
            value={`${mockStats.graduationRate}%`}
            icon={<TrendingUp className="h-4 w-4" />}
            description="Last academic year"
            trend={{ value: 2, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Department Enrollment
              </CardTitle>
              <CardDescription>
                Student distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockStats.departmentStats.map((dept, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{dept.department}</span>
                    <span className="text-sm text-gray-600">{dept.count} students</span>
                  </div>
                  <Progress 
                    value={(dept.count / mockStats.totalStudents) * 100} 
                    className="h-2" 
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* System Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                System Alerts
              </CardTitle>
              <CardDescription>
                Important notifications and system status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSystemAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className={`p-1 rounded-full ${
                      alert.priority === 'high' 
                        ? 'bg-red-100' 
                        : alert.priority === 'medium' 
                        ? 'bg-yellow-100' 
                        : 'bg-blue-100'
                    }`}>
                      <AlertTriangle className={`h-3 w-3 ${
                        alert.priority === 'high' 
                          ? 'text-red-600' 
                          : alert.priority === 'medium' 
                          ? 'text-yellow-600' 
                          : 'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {alert.title}
                      </p>
                      <p className="text-xs text-gray-600">
                        {alert.message}
                      </p>
                    </div>
                    <Badge 
                      variant={alert.priority === 'high' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {alert.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent System Activity</CardTitle>
              <CardDescription>
                Latest updates and system events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="p-2 bg-blue-100 rounded-full">
                      {activity.type === 'user' && <UserPlus className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'course' && <BookOpen className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'enrollment' && <GraduationCap className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'system' && <Settings className="h-4 w-4 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500">
                        {activity.department} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Events
              </CardTitle>
              <CardDescription>
                Important dates and scheduled events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUpcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{event.title}</p>
                      <p className="text-sm text-gray-600">{event.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{event.date}</p>
                      <p className="text-xs text-gray-500">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common administrative tasks and management options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Button asChild className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/users">
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Manage Users</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/courses">
                  <BookOpen className="h-6 w-6" />
                  <span className="text-sm">Manage Courses</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/departments">
                  <Building className="h-6 w-6" />
                  <span className="text-sm">Departments</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/reports">
                  <BarChart3 className="h-6 w-6" />
                  <span className="text-sm">Generate Reports</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/calendar">
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm">Academic Calendar</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
                <Link href="/admin/settings">
                  <Settings className="h-6 w-6" />
                  <span className="text-sm">System Settings</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
