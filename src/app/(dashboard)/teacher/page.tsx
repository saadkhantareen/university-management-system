'use client'

import { useSession } from 'next-auth/react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  BookOpen, 
  CheckSquare, 
  Clock,
  Calendar,
  AlertTriangle,
  BarChart3,
  GraduationCap
} from 'lucide-react'
import Link from 'next/link'

// Mock data - replace with actual API calls
const mockStats = {
  totalSections: 4,
  totalStudents: 85,
  pendingGrading: 12,
  todayClasses: 3,
  avgClassAttendance: 82
}

const mockTodayClasses = [
  {
    id: 1,
    course: 'Database Systems',
    section: 'Section A',
    time: '09:00 - 10:30',
    room: 'Room 101',
    students: 28
  },
  {
    id: 2,
    course: 'Algorithm Analysis',
    section: 'Section A',
    time: '14:00 - 15:30',
    room: 'Room 203',
    students: 32
  },
  {
    id: 3,
    course: 'Database Systems',
    section: 'Section B',
    time: '16:00 - 17:30',
    room: 'Room 101',
    students: 25
  }
]

const mockPendingTasks = [
  {
    id: 1,
    type: 'Assignment',
    title: 'Database Design Assignment',
    course: 'CS 301 - Database Systems',
    dueDate: '2024-01-20',
    submissions: 18,
    total: 28,
    priority: 'high' as const
  },
  {
    id: 2,
    type: 'Quiz',
    title: 'Midterm Quiz - Algorithms',
    course: 'CS 302 - Algorithm Analysis',
    dueDate: '2024-01-22',
    submissions: 25,
    total: 32,
    priority: 'medium' as const
  },
  {
    id: 3,
    type: 'Assignment',
    title: 'SQL Queries Practice',
    course: 'CS 301 - Database Systems',
    dueDate: '2024-01-25',
    submissions: 12,
    total: 25,
    priority: 'low' as const
  }
]

const mockRecentActivity = [
  {
    id: 1,
    type: 'submission',
    message: 'Alice Wilson submitted Database Design Assignment',
    time: '2 hours ago',
    course: 'CS 301'
  },
  {
    id: 2,
    type: 'attendance',
    message: 'Attendance marked for Algorithm Analysis - Section A',
    time: '3 hours ago',
    course: 'CS 302'
  },
  {
    id: 3,
    type: 'grade',
    message: 'Graded 5 assignments for Database Systems',
    time: '1 day ago',
    course: 'CS 301'
  },
  {
    id: 4,
    type: 'announcement',
    message: 'Posted announcement about midterm exam schedule',
    time: '2 days ago',
    course: 'All Courses'
  }
]

export default function TeacherDashboard() {
  const { data: session } = useSession()

  return (
    <DashboardLayout 
      title="Teacher Dashboard" 
      description={`Welcome back, ${session?.user?.firstName}!`}
    >
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <StatCard
            title="My Sections"
            value={mockStats.totalSections}
            icon={<BookOpen className="h-4 w-4" />}
            description="Active sections"
          />
          <StatCard
            title="Total Students"
            value={mockStats.totalStudents}
            icon={<Users className="h-4 w-4" />}
            description="Across all sections"
          />
          <StatCard
            title="Pending Grading"
            value={mockStats.pendingGrading}
            icon={<CheckSquare className="h-4 w-4" />}
            description="Assignments to grade"
          />
          <StatCard
            title="Today's Classes"
            value={mockStats.todayClasses}
            icon={<Clock className="h-4 w-4" />}
            description="Scheduled for today"
          />
          <StatCard
            title="Avg. Attendance"
            value={`${mockStats.avgClassAttendance}%`}
            icon={<BarChart3 className="h-4 w-4" />}
            description="Class attendance"
            trend={{ value: 3, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Today's Classes
              </CardTitle>
              <CardDescription>
                Your scheduled classes for today
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTodayClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{classItem.course}</p>
                      <p className="text-sm text-gray-600">
                        {classItem.section} • {classItem.room}
                      </p>
                      <p className="text-xs text-gray-500">
                        {classItem.students} students
                      </p>
                    </div>
                    <Badge variant="outline">{classItem.time}</Badge>
                  </div>
                ))}
                {mockTodayClasses.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No classes today</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Pending Tasks
              </CardTitle>
              <CardDescription>
                Assignments and quizzes awaiting grading
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPendingTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{task.title}</p>
                      <p className="text-sm text-gray-600">{task.course}</p>
                      <p className="text-xs text-gray-500">
                        {task.submissions}/{task.total} submissions
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant={
                          task.priority === 'high' 
                            ? 'destructive' 
                            : task.priority === 'medium' 
                            ? 'default' 
                            : 'secondary'
                        }
                        className="mb-1"
                      >
                        {task.type}
                      </Badge>
                      <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/teacher/grading">View All Grading</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest updates from your classes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="p-2 bg-blue-100 rounded-full">
                      {activity.type === 'submission' && <CheckSquare className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'attendance' && <Clock className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'grade' && <GraduationCap className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'announcement' && <AlertTriangle className="h-4 w-4 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500">
                        {activity.course} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full justify-start">
                <Link href="/teacher/attendance">
                  <Clock className="mr-2 h-4 w-4" />
                  Take Attendance
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/teacher/assignments">
                  <CheckSquare className="mr-2 h-4 w-4" />
                  Create Assignment
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/teacher/grading">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Grade Submissions
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/teacher/resources">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Upload Resources
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/teacher/announcements">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Make Announcement
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/teacher/analytics">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Analytics
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
