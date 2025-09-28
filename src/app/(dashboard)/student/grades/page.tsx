'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Award, 
  TrendingUp, 
  Download,
  BarChart3,
  Target,
  Calendar
} from 'lucide-react'

// Mock grades data
const mockGrades = [
  {
    id: 1,
    course: 'CS 301 - Database Systems',
    courseCode: 'CS 301',
    instructor: 'Dr. Smith',
    creditHours: 3,
    assignments: [
      { name: 'Assignment 1', marks: 85, total: 100, weight: 20 },
      { name: 'Assignment 2', marks: 92, total: 100, weight: 20 },
      { name: 'Midterm', marks: 78, total: 100, weight: 30 },
      { name: 'Final Project', marks: null, total: 100, weight: 30 }
    ],
    currentGrade: 'B+',
    currentPercentage: 85.5,
    gradePoints: 3.3
  },
  {
    id: 2,
    course: 'CS 405 - Web Development',
    courseCode: 'CS 405',
    instructor: 'Prof. Johnson',
    creditHours: 4,
    assignments: [
      { name: 'Project 1', marks: 95, total: 100, weight: 25 },
      { name: 'Project 2', marks: 88, total: 100, weight: 25 },
      { name: 'Midterm', marks: 90, total: 100, weight: 25 },
      { name: 'Final Project', marks: 94, total: 100, weight: 25 }
    ],
    currentGrade: 'A-',
    currentPercentage: 91.75,
    gradePoints: 3.7
  },
  {
    id: 3,
    course: 'CS 302 - Algorithm Analysis',
    courseCode: 'CS 302',
    instructor: 'Dr. Wilson',
    creditHours: 3,
    assignments: [
      { name: 'Assignment 1', marks: 82, total: 100, weight: 15 },
      { name: 'Assignment 2', marks: 89, total: 100, weight: 15 },
      { name: 'Assignment 3', marks: 76, total: 100, weight: 20 },
      { name: 'Midterm', marks: 85, total: 100, weight: 25 },
      { name: 'Final Exam', marks: null, total: 100, weight: 25 }
    ],
    currentGrade: 'B',
    currentPercentage: 83.2,
    gradePoints: 3.0
  }
]

const semesterHistory = [
  { semester: 'Fall 2023', gpa: 3.4, credits: 15, status: 'Completed' },
  { semester: 'Spring 2024', gpa: 3.6, credits: 18, status: 'Completed' },
  { semester: 'Fall 2024', gpa: 3.3, credits: 18, status: 'In Progress' }
]

export default function GradesPage() {
  const [selectedSemester, setSelectedSemester] = useState('current')
  const [selectedCourse, setSelectedCourse] = useState('all')

  const calculateCurrentGPA = () => {
    const totalPoints = mockGrades.reduce((sum, course) => sum + (course.gradePoints * course.creditHours), 0)
    const totalCredits = mockGrades.reduce((sum, course) => sum + course.creditHours, 0)
    return (totalPoints / totalCredits).toFixed(2)
  }

  const calculateCGPA = () => {
    const allSemesters = semesterHistory.filter(s => s.status === 'Completed')
    const totalPoints = allSemesters.reduce((sum, sem) => sum + (sem.gpa * sem.credits), 0)
    const totalCredits = allSemesters.reduce((sum, sem) => sum + sem.credits, 0)
    return (totalPoints / totalCredits).toFixed(2)
  }

  const getGradeColor = (grade: string) => {
    switch (grade.charAt(0)) {
      case 'A': return 'bg-green-100 text-green-800 border-green-200'
      case 'B': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'C': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'D': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'F': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const filteredGrades = selectedCourse === 'all' 
    ? mockGrades 
    : mockGrades.filter(grade => grade.courseCode === selectedCourse)

  return (
    <DashboardLayout title="My Grades" description="View your academic performance and grade history">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current GPA</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{calculateCurrentGPA()}</div>
              <p className="text-xs text-muted-foreground">This semester</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cumulative GPA</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{calculateCGPA()}</div>
              <p className="text-xs text-muted-foreground">Overall</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credits Earned</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">33</div>
              <p className="text-xs text-muted-foreground">Total credits</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Credits</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockGrades.reduce((sum, course) => sum + course.creditHours, 0)}
              </div>
              <p className="text-xs text-muted-foreground">This semester</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Semester Grades */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Current Semester Grades</CardTitle>
                    <CardDescription>Your grades for enrolled courses</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Courses</SelectItem>
                        {mockGrades.map(grade => (
                          <SelectItem key={grade.courseCode} value={grade.courseCode}>
                            {grade.courseCode}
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
                  {filteredGrades.map((grade) => (
                    <Card key={grade.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">{grade.course}</h3>
                            <p className="text-gray-600">{grade.instructor} • {grade.creditHours} Credits</p>
                          </div>
                          <div className="text-right">
                            <Badge className={`${getGradeColor(grade.currentGrade)} border`}>
                              {grade.currentGrade}
                            </Badge>
                            <p className="text-sm text-gray-600 mt-1">{grade.currentPercentage}%</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">Overall Progress</span>
                            <span className="text-sm text-gray-600">{grade.currentPercentage}%</span>
                          </div>
                          <Progress value={grade.currentPercentage} className="h-2" />
                        </div>

                        <div className="mt-4 space-y-2">
                          <h4 className="font-medium text-gray-900">Assignment Breakdown:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {grade.assignments.map((assignment, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span className="text-gray-600">{assignment.name} ({assignment.weight}%):</span>
                                <span className={assignment.marks ? 'font-medium' : 'text-gray-400'}>
                                  {assignment.marks ? `${assignment.marks}/${assignment.total}` : 'Pending'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* GPA History & Academic Summary */}
          <div className="space-y-6">
            {/* GPA Trend */}
            <Card>
              <CardHeader>
                <CardTitle>GPA History</CardTitle>
                <CardDescription>Your academic performance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {semesterHistory.map((semester, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{semester.semester}</p>
                        <p className="text-sm text-gray-600">{semester.credits} Credits</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{semester.gpa}</p>
                        <Badge variant={semester.status === 'Completed' ? 'default' : 'secondary'} className="text-xs">
                          {semester.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Academic Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Academic Goals</CardTitle>
                <CardDescription>Track your progress towards goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Target GPA: 3.5</span>
                    <span className="text-sm text-gray-600">{calculateCurrentGPA()}/3.5</span>
                  </div>
                  <Progress value={(parseFloat(calculateCurrentGPA()) / 3.5) * 100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Graduation Credits: 120</span>
                    <span className="text-sm text-gray-600">51/120</span>
                  </div>
                  <Progress value={(51 / 120) * 100} className="h-2" />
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
                  <Download className="mr-2 h-4 w-4" />
                  Download Transcript
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Grade Calculator
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Academic Calendar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
