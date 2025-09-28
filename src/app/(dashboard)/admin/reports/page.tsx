'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  BarChart3, 
  Download, 
  FileText,
  TrendingUp,
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  Eye
} from 'lucide-react'

// Mock data for reports
const mockReports = [
  {
    id: 1,
    name: 'Student Enrollment Report',
    description: 'Detailed analysis of student enrollment trends',
    type: 'enrollment',
    lastGenerated: '2024-01-28',
    size: '2.4 MB',
    format: 'PDF',
    status: 'ready'
  },
  {
    id: 2,
    name: 'Faculty Performance Report',
    description: 'Teaching performance and student feedback analysis',
    type: 'faculty',
    lastGenerated: '2024-01-25',
    size: '1.8 MB',
    format: 'Excel',
    status: 'ready'
  },
  {
    id: 3,
    name: 'Financial Summary Report',
    description: 'University financial overview and budget analysis',
    type: 'financial',
    lastGenerated: '2024-01-20',
    size: '3.2 MB',
    format: 'PDF',
    status: 'ready'
  },
  {
    id: 4,
    name: 'Course Completion Analysis',
    description: 'Student success rates and course completion statistics',
    type: 'academic',
    lastGenerated: '2024-01-15',
    size: '1.5 MB',
    format: 'PDF',
    status: 'ready'
  },
  {
    id: 5,
    name: 'Attendance Report',
    description: 'University-wide attendance patterns and trends',
    type: 'attendance',
    lastGenerated: '2024-01-28',
    size: '980 KB',
    format: 'Excel',
    status: 'ready'
  }
]

const reportTemplates = [
  {
    id: 1,
    name: 'Student Demographics',
    description: 'Age, gender, and geographic distribution of students',
    icon: Users,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: 2,
    name: 'Academic Performance',
    description: 'GPA trends, grade distribution, and success rates',
    icon: GraduationCap,
    color: 'bg-green-100 text-green-600'
  },
  {
    id: 3,
    name: 'Course Analytics',
    description: 'Course popularity, completion rates, and feedback',
    icon: BookOpen,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    id: 4,
    name: 'Financial Overview',
    description: 'Revenue, expenses, and budget utilization',
    icon: TrendingUp,
    color: 'bg-yellow-100 text-yellow-600'
  }
]

const mockAnalytics = {
  totalStudents: 1245,
  totalTeachers: 78,
  avgGPA: 3.2,
  graduationRate: 87,
  attendanceRate: 82,
  satisfactionScore: 4.3
}

export default function ReportsPage() {
  const [reportType, setReportType] = useState('all')
  const [dateRange, setDateRange] = useState('month')

  const filteredReports = mockReports.filter(report => 
    reportType === 'all' || report.type === reportType
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <Badge className="bg-green-100 text-green-800">Ready</Badge>
      case 'generating':
        return <Badge className="bg-yellow-100 text-yellow-800">Generating</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800">Error</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <DashboardLayout title="Reports & Analytics" description="Generate and view university reports">
      <div className="space-y-6">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.totalStudents.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Faculty</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.totalTeachers}</div>
              <p className="text-xs text-muted-foreground">+2 this semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg GPA</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.avgGPA}</div>
              <p className="text-xs text-muted-foreground">+0.1 improvement</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Graduation Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.graduationRate}%</div>
              <p className="text-xs text-muted-foreground">+2% from last year</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">+3% this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnalytics.satisfactionScore}/5</div>
              <p className="text-xs text-muted-foreground">Student feedback</p>
            </CardContent>
          </Card>
        </div>

        {/* Report Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Templates</CardTitle>
            <CardDescription>Generate common reports with pre-configured templates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {reportTemplates.map((template) => {
                const Icon = template.icon
                return (
                  <Card key={template.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className={`p-3 rounded-full w-fit mb-4 ${template.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-semibold mb-2">{template.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                      <Button className="w-full" size="sm">
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Reports</CardTitle>
                <CardDescription>View and download previously generated reports</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="enrollment">Enrollment</SelectItem>
                    <SelectItem value="faculty">Faculty</SelectItem>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="attendance">Attendance</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="h-12 px-4 text-left align-middle font-medium">Report Name</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Generated</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Size</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map((report) => (
                      <tr key={report.id} className="border-b">
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{report.name}</p>
                            <p className="text-sm text-muted-foreground">{report.description}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="capitalize">{report.type}</Badge>
                        </td>
                        <td className="p-4 text-muted-foreground">{report.lastGenerated}</td>
                        <td className="p-4 text-muted-foreground">{report.size}</td>
                        <td className="p-4">{getStatusBadge(report.status)}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
