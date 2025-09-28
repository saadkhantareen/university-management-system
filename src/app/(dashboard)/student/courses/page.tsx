'use client'

import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { BookOpen, Clock, Users, Calendar } from 'lucide-react'

// Mock data
const mockCourses = [
  {
    id: 1,
    courseCode: 'CS 301',
    courseName: 'Database Systems',
    instructor: 'Dr. Smith',
    credits: 3,
    schedule: 'Mon, Wed, Fri 9:00-10:30',
    room: 'Room 101',
    progress: 65,
    attendance: 85,
    nextClass: '2024-01-15 09:00',
    status: 'active' as const
  },
  {
    id: 2,
    courseCode: 'CS 405',
    courseName: 'Web Development',
    instructor: 'Prof. Johnson',
    credits: 4,
    schedule: 'Tue, Thu 11:00-12:30',
    room: 'Lab 205',
    progress: 70,
    attendance: 90,
    nextClass: '2024-01-16 11:00',
    status: 'active' as const
  },
  {
    id: 3,
    courseCode: 'CS 302',
    courseName: 'Algorithm Analysis',
    instructor: 'Dr. Wilson',
    credits: 3,
    schedule: 'Mon, Wed 14:00-15:30',
    room: 'Room 203',
    progress: 55,
    attendance: 80,
    nextClass: '2024-01-15 14:00',
    status: 'active' as const
  },
  {
    id: 4,
    courseCode: 'CS 250',
    courseName: 'Data Structures',
    instructor: 'Dr. Brown',
    credits: 3,
    schedule: 'Completed',
    room: 'N/A',
    progress: 100,
    attendance: 88,
    nextClass: null,
    status: 'completed' as const
  }
]

export default function StudentCoursesPage() {
  const activeCourses = mockCourses.filter(course => course.status === 'active')
  const completedCourses = mockCourses.filter(course => course.status === 'completed')

  return (
    <DashboardLayout 
      title="My Courses" 
      description="View your enrolled courses and track your progress"
    >
      <div className="space-y-6">
        {/* Active Courses */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{course.courseCode}</CardTitle>
                      <CardDescription className="font-medium text-gray-900">
                        {course.courseName}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">{course.credits} Credits</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      {course.instructor}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      {course.schedule}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      {course.room}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">Course Progress</span>
                        <span className="text-sm text-gray-600">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">Attendance</span>
                        <span className="text-sm text-gray-600">{course.attendance}%</span>
                      </div>
                      <Progress 
                        value={course.attendance} 
                        className="h-2" 
                      />
                    </div>
                  </div>

                  {course.nextClass && (
                    <div className="pt-2 border-t">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        Next class: {new Date(course.nextClass).toLocaleDateString()} at{' '}
                        {new Date(course.nextClass).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  )}

                  <Button className="w-full mt-4">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Completed Courses */}
        {completedCourses.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Completed Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCourses.map((course) => (
                <Card key={course.id} className="bg-gray-50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-gray-700">{course.courseCode}</CardTitle>
                        <CardDescription className="font-medium text-gray-600">
                          {course.courseName}
                        </CardDescription>
                      </div>
                      <Badge variant="outline">Completed</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      {course.instructor}
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">Final Attendance</span>
                        <span className="text-sm text-gray-600">{course.attendance}%</span>
                      </div>
                      <Progress value={course.attendance} className="h-2" />
                    </div>

                    <Button variant="outline" className="w-full">
                      View Certificate
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
