'use client'

import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  CheckSquare, 
  Clock, 
  Upload, 
  Download,
  Calendar,
  AlertTriangle
} from 'lucide-react'

const mockAssignments = [
  {
    id: 1,
    title: 'Database Design Project',
    course: 'CS 301 - Database Systems',
    dueDate: '2024-02-15',
    totalMarks: 100,
    submittedAt: '2024-02-12',
    status: 'submitted',
    grade: 85,
    feedback: 'Excellent work on the ER diagram. Good normalization approach.'
  },
  {
    id: 2,
    title: 'React Web Application',
    course: 'CS 405 - Web Development',
    dueDate: '2024-02-20',
    totalMarks: 150,
    submittedAt: null,
    status: 'pending',
    grade: null,
    feedback: null
  },
  {
    id: 3,
    title: 'Algorithm Complexity Analysis',
    course: 'CS 302 - Algorithm Analysis',
    dueDate: '2024-02-10',
    totalMarks: 75,
    submittedAt: '2024-02-09',
    status: 'graded',
    grade: 92,
    feedback: 'Outstanding analysis. Clear explanation of time complexity.'
  }
]

export default function AssignmentsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Badge className="bg-blue-100 text-blue-800">Submitted</Badge>
      case 'graded':
        return <Badge className="bg-green-100 text-green-800">Graded</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800">Overdue</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <DashboardLayout title="My Assignments" description="View and manage your course assignments">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
              <CheckSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAssignments.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Submitted</CardTitle>
              <Upload className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAssignments.filter(a => a.status === 'submitted' || a.status === 'graded').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAssignments.filter(a => a.status === 'pending').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <CheckSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(mockAssignments.filter(a => a.grade).reduce((sum, a) => sum + a.grade!, 0) / mockAssignments.filter(a => a.grade).length)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {mockAssignments.map((assignment) => (
            <Card key={assignment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{assignment.title}</h3>
                      {getStatusBadge(assignment.status)}
                    </div>
                    
                    <p className="text-gray-600 mb-3">{assignment.course}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Due Date:</span>
                        <div className="flex items-center mt-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="font-medium">{assignment.dueDate}</span>
                          {assignment.status === 'pending' && getDaysRemaining(assignment.dueDate) <= 3 && (
                            <AlertTriangle className="h-4 w-4 ml-2 text-orange-500" />
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <span className="text-gray-500">Total Marks:</span>
                        <p className="font-medium">{assignment.totalMarks}</p>
                      </div>
                      
                      {assignment.submittedAt && (
                        <div>
                          <span className="text-gray-500">Submitted:</span>
                          <p className="font-medium">{assignment.submittedAt}</p>
                        </div>
                      )}
                      
                      {assignment.grade !== null && (
                        <div>
                          <span className="text-gray-500">Grade:</span>
                          <p className="font-medium text-green-600">{assignment.grade}/{assignment.totalMarks}</p>
                        </div>
                      )}
                    </div>
                    
                    {assignment.feedback && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm font-medium text-green-800 mb-1">Feedback:</p>
                        <p className="text-sm text-green-700">{assignment.feedback}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    {assignment.status === 'pending' && (
                      <Button size="sm">
                        <Upload className="h-4 w-4 mr-1" />
                        Submit
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
