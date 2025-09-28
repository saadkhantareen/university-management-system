'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar,
  AlertTriangle,
  TrendingUp,
  Download,
  Filter
} from 'lucide-react'

// Mock attendance data
const mockAttendance = [
  {
    id: 1,
    course: 'CS 301 - Database Systems',
    courseCode: 'CS 301',
    instructor: 'Dr. Smith',
    totalClasses: 24,
    attendedClasses: 20,
    percentage: 83.3,
    status: 'good',
    recentAttendance: [
      { date: '2024-01-28', status: 'present' },
      { date: '2024-01-26', status: 'present' },
      { date: '2024-01-24', status: 'absent' },
      { date: '2024-01-22', status: 'present' },
      { date: '2024-01-19', status: 'late' },
      { date: '2024-01-17', status: 'present' },
      { date: '2024-01-15', status: 'present' }
    ]
  },
  {
    id: 2,
    course: 'CS 405 - Web Development',
    courseCode: 'CS 405',
    instructor: 'Prof. Johnson',
    totalClasses: 16,
    attendedClasses: 15,
    percentage: 93.8,
    status: 'excellent',
    recentAttendance: [
      { date: '2024-01-25', status: 'present' },
      { date: '2024-01-23', status: 'present' },
      { date: '2024-01-18', status: 'present' },
      { date: '2024-01-16', status: 'present' },
      { date: '2024-01-11', status: 'absent' },
      { date: '2024-01-09', status: 'present' },
      { date: '2024-01-04', status: 'present' }
    ]
  },
  {
    id: 3,
    course: 'CS 302 - Algorithm Analysis',
    courseCode: 'CS 302',
    instructor: 'Dr. Wilson',
    totalClasses: 20,
    attendedClasses: 14,
    percentage: 70.0,
    status: 'warning',
    recentAttendance: [
      { date: '2024-01-27', status: 'absent' },
      { date: '2024-01-25', status: 'present' },
      { date: '2024-01-22', status: 'absent' },
      { date: '2024-01-20', status: 'present' },
      { date: '2024-01-18', status: 'late' },
      { date: '2024-01-15', status: 'absent' },
      { date: '2024-01-13', status: 'present' }
    ]
  }
]

const monthlyAttendance = [
  { month: 'September', percentage: 85 },
  { month: 'October', percentage: 82 },
  { month: 'November', percentage: 78 },
  { month: 'December', percentage: 88 },
  { month: 'January', percentage: 83 }
]

export default function AttendancePage() {
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedMonth, setSelectedMonth] = useState('current')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800'
      case 'good': return 'bg-blue-100 text-blue-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'critical': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAttendanceIcon = (status: string) => {
    switch (status) {
      case 'present': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'absent': return <XCircle className="h-4 w-4 text-red-500" />
      case 'late': return <Clock className="h-4 w-4 text-yellow-500" />
      default: return null
    }
  }

  const getOverallAttendance = () => {
    const totalClasses = mockAttendance.reduce((sum, course) => sum + course.totalClasses, 0)
    const totalAttended = mockAttendance.reduce((sum, course) => sum + course.attendedClasses, 0)
    return Math.round((totalAttended / totalClasses) * 100)
  }

  const getAtRiskCourses = () => {
    return mockAttendance.filter(course => course.percentage < 75).length
  }

  const filteredAttendance = selectedCourse === 'all' 
    ? mockAttendance 
    : mockAttendance.filter(course => course.courseCode === selectedCourse)

  return (
    <DashboardLayout title="My Attendance" description="Track your class attendance and monitor your progress">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getOverallAttendance()}%</div>
              <p className="text-xs text-muted-foreground">This semester</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Classes Attended</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAttendance.reduce((sum, course) => sum + course.attendedClasses, 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                of {mockAttendance.reduce((sum, course) => sum + course.totalClasses, 0)} total
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">At Risk Courses</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getAtRiskCourses()}</div>
              <p className="text-xs text-muted-foreground">Below 75% attendance</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">83%</div>
              <p className="text-xs text-muted-foreground">January 2024</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Course-wise Attendance */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Course Attendance</CardTitle>
                    <CardDescription>Your attendance record for each course</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Courses</SelectItem>
                        {mockAttendance.map(course => (
                          <SelectItem key={course.courseCode} value={course.courseCode}>
                            {course.courseCode}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {filteredAttendance.map((course) => (
                    <Card key={course.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">{course.course}</h3>
                            <p className="text-gray-600">{course.instructor}</p>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(course.status)}>
                              {course.percentage}%
                            </Badge>
                            <p className="text-sm text-gray-600 mt-1">
                              {course.attendedClasses}/{course.totalClasses} classes
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">Attendance Progress</span>
                            <span className="text-sm text-gray-600">{course.percentage}%</span>
                          </div>
                          <Progress 
                            value={course.percentage} 
                            className={`h-2 ${
                              course.percentage >= 75 ? '' : 'bg-red-100'
                            }`}
                          />
                          {course.percentage < 75 && (
                            <p className="text-xs text-red-600 flex items-center">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Warning: Below minimum attendance requirement (75%)
                            </p>
                          )}
                        </div>

                        <div className="mt-4">
                          <h4 className="font-medium text-gray-900 mb-3">Recent Attendance:</h4>
                          <div className="grid grid-cols-7 gap-2">
                            {course.recentAttendance.map((record, index) => (
                              <div
                                key={index}
                                className="flex flex-col items-center p-2 rounded-lg bg-gray-50"
                                title={`${record.date} - ${record.status}`}
                              >
                                <div className="text-xs text-gray-600 mb-1">
                                  {new Date(record.date).getDate()}
                                </div>
                                {getAttendanceIcon(record.status)}
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-center space-x-4 mt-3 text-xs text-gray-600">
                            <div className="flex items-center">
                              <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                              Present
                            </div>
                            <div className="flex items-center">
                              <XCircle className="h-3 w-3 text-red-500 mr-1" />
                              Absent
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 text-yellow-500 mr-1" />
                              Late
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Trends & Summary */}
          <div className="space-y-6">
            {/* Monthly Attendance Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
                <CardDescription>Your attendance over the past months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyAttendance.map((month, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{month.month}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20">
                          <Progress value={month.percentage} className="h-2" />
                        </div>
                        <span className="text-sm font-medium w-12">{month.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Attendance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance Summary</CardTitle>
                <CardDescription>Key metrics and insights</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-lg font-bold text-green-600">2</p>
                    <p className="text-xs text-green-700">Excellent</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="text-lg font-bold text-yellow-600">1</p>
                    <p className="text-xs text-yellow-700">At Risk</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Recommendation:</strong> Improve attendance in CS 302 to meet minimum requirements.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Class Schedule
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Set Attendance Goals
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
