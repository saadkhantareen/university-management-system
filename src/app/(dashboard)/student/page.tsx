'use client'

import { useSession } from 'next-auth/react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  BookOpen, 
  Clock, 
  CheckSquare, 
  Award, 
  Calendar,
  AlertTriangle,
  TrendingUp
} from 'lucide-react'
import Link from 'next/link'

// Mock data - replace with actual API calls
const mockStats = {
  totalCourses: 6,
  completedAssignments: 12,
  pendingAssignments: 3,
  averageAttendance: 85,
  currentGPA: 3.67,
  totalCredits: 18
}

const mockUpcomingDeadlines = [
  {
    id: 1,
    title: 'Database Systems Assignment',
    course: 'CS 301',
    dueDate: '2024-01-15',
    priority: 'high' as const
  },
  {
    id: 2,
    title: 'Web Development Quiz',
    course: 'CS 405',
    dueDate: '2024-01-18',
    priority: 'medium' as const
  },
  {
    id: 3,
    title: 'Algorithm Analysis Project',
    course: 'CS 302',
    dueDate: '2024-01-22',
    priority: 'low' as const
  }
]

const mockRecentGrades = [
  {
    id: 1,
    assignment: 'Midterm Exam',
    course: 'Data Structures',
    grade: 'A-',
    points: 88,
    total: 100
  },
  {
    id: 2,
    assignment: 'Programming Assignment 3',
    course: 'Object Oriented Programming',
    grade: 'B+',
    points: 85,
    total: 100
  },
  {
    id: 3,
    assignment: 'Research Paper',
    course: 'Software Engineering',
    grade: 'A',
    points: 95,
    total: 100
  }
]

const mockTodaySchedule = [
  {
    id: 1,
    course: 'Database Systems',
    time: '09:00 - 10:30',
    room: 'Room 101',
    type: 'Lecture'
  },
  {
    id: 2,
    course: 'Web Development',
    time: '11:00 - 12:30',
    room: 'Lab 205',
    type: 'Lab'
  },
  {
    id: 3,
    course: 'Software Engineering',
    time: '14:00 - 15:30',
    room: 'Room 203',
    type: 'Lecture'
  }
]

export default function StudentDashboard() {
  const { data: session } = useSession()

  return (
    <DashboardLayout 
      title="Dashboard" 
      description={`Welcome back, ${session?.user?.firstName}!`}
    >
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Enrolled Courses"
            value={mockStats.totalCourses}
            icon={<BookOpen className="h-4 w-4" />}
            description="This semester"
          />
          <StatCard
            title="Average Attendance"
            value={`${mockStats.averageAttendance}%`}
            icon={<Clock className="h-4 w-4" />}
            description="Overall attendance"
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Pending Assignments"
            value={mockStats.pendingAssignments}
            icon={<CheckSquare className="h-4 w-4" />}
            description="Due this week"
          />
          <StatCard
            title="Current GPA"
            value={mockStats.currentGPA.toFixed(2)}
            icon={<Award className="h-4 w-4" />}
            description="Semester GPA"
            trend={{ value: 0.15, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Today's Schedule
              </CardTitle>
              <CardDescription>
                Your classes for today
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTodaySchedule.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{item.course}</p>
                      <p className="text-sm text-gray-600">{item.room} • {item.type}</p>
                    </div>
                    <Badge variant="outline">{item.time}</Badge>
                  </div>
                ))}
                {mockTodaySchedule.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No classes today</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Upcoming Deadlines
              </CardTitle>
              <CardDescription>
                Assignments due soon
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUpcomingDeadlines.map((deadline) => (
                  <div
                    key={deadline.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{deadline.title}</p>
                      <p className="text-sm text-gray-600">{deadline.course}</p>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant={
                          deadline.priority === 'high' 
                            ? 'destructive' 
                            : deadline.priority === 'medium' 
                            ? 'default' 
                            : 'secondary'
                        }
                      >
                        {deadline.dueDate}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/student/assignments">View All Assignments</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Grades */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Recent Grades
              </CardTitle>
              <CardDescription>
                Your latest assignment results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentGrades.map((grade) => (
                  <div
                    key={grade.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{grade.assignment}</p>
                      <p className="text-sm text-gray-600">{grade.course}</p>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant="outline"
                        className={
                          grade.grade.startsWith('A') 
                            ? 'border-green-200 text-green-800 bg-green-50' 
                            : grade.grade.startsWith('B')
                            ? 'border-blue-200 text-blue-800 bg-blue-50'
                            : 'border-yellow-200 text-yellow-800 bg-yellow-50'
                        }
                      >
                        {grade.grade}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        {grade.points}/{grade.total}
                      </p>
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/student/grades">View All Grades</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Semester Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Semester Progress</CardTitle>
              <CardDescription>
                Your academic progress this semester
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Course Completion</span>
                  <span className="text-sm text-gray-600">60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Assignment Submission</span>
                  <span className="text-sm text-gray-600">80%</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Attendance Rate</span>
                  <span className="text-sm text-gray-600">{mockStats.averageAttendance}%</span>
                </div>
                <Progress value={mockStats.averageAttendance} className="h-2" />
              </div>

              <div className="pt-4 border-t">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{mockStats.currentGPA}</p>
                    <p className="text-xs text-gray-600">Current GPA</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">{mockStats.totalCredits}</p>
                    <p className="text-xs text-gray-600">Credits</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
