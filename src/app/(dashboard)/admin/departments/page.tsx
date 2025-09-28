'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { 
  Building, 
  Plus, 
  Search,
  Edit,
  Trash2,
  Users,
  BookOpen,
  GraduationCap
} from 'lucide-react'

// Mock data
const mockDepartments = [
  {
    id: 1,
    name: 'Computer Science',
    code: 'CS',
    description: 'Department of Computer Science and Information Technology',
    head: 'Dr. John Smith',
    established: '1985',
    students: 425,
    teachers: 18,
    courses: 24,
    programs: ['Bachelor of Science in Computer Science', 'Master of Science in Computer Science'],
    budget: 2500000,
    performance: 85
  },
  {
    id: 2,
    name: 'Engineering',
    code: 'ENG',
    description: 'Department of Mechanical and Electrical Engineering',
    head: 'Prof. Michael Johnson',
    established: '1978',
    students: 380,
    teachers: 22,
    courses: 32,
    programs: ['Bachelor of Engineering - Mechanical', 'Bachelor of Engineering - Electrical'],
    budget: 3200000,
    performance: 82
  },
  {
    id: 3,
    name: 'Business Administration',
    code: 'BUS',
    description: 'Department of Business and Management Studies',
    head: 'Dr. Sarah Williams',
    established: '1990',
    students: 290,
    teachers: 15,
    courses: 18,
    programs: ['Bachelor of Business Administration', 'Master of Business Administration'],
    budget: 1800000,
    performance: 78
  },
  {
    id: 4,
    name: 'Arts & Sciences',
    code: 'AS',
    description: 'Department of Liberal Arts and Basic Sciences',
    head: 'Prof. David Brown',
    established: '1975',
    students: 150,
    teachers: 12,
    courses: 16,
    programs: ['Bachelor of Arts', 'Bachelor of Science'],
    budget: 1200000,
    performance: 80
  }
]

export default function DepartmentsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredDepartments = mockDepartments.filter(dept => 
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardLayout title="Department Management" description="Manage university departments and structure">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Departments</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockDepartments.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockDepartments.reduce((sum, dept) => sum + dept.students, 0)}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Faculty</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockDepartments.reduce((sum, dept) => sum + dept.teachers, 0)}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockDepartments.reduce((sum, dept) => sum + dept.courses, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Departments Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Departments</CardTitle>
                <CardDescription>Manage university departments and their structure</CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Department
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Departments Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredDepartments.map((dept) => (
                <Card key={dept.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{dept.name}</CardTitle>
                        <CardDescription className="font-medium">
                          {dept.code} • Established {dept.established}
                        </CardDescription>
                      </div>
                      <Badge variant="outline">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-sm text-gray-600">{dept.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Department Head:</span>
                          <span className="font-medium">{dept.head}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Students:</span>
                          <span className="font-medium">{dept.students}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Faculty:</span>
                          <span className="font-medium">{dept.teachers}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Courses:</span>
                          <span className="font-medium">{dept.courses}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Budget:</span>
                          <span className="font-medium">${(dept.budget / 1000000).toFixed(1)}M</span>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-gray-600">Performance:</span>
                            <span className="text-sm font-medium">{dept.performance}%</span>
                          </div>
                          <Progress value={dept.performance} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Programs Offered:</p>
                      <div className="space-y-1">
                        {dept.programs.map((program, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1 mb-1">
                            {program}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-4 border-t">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-1" />
                        Faculty
                      </Button>
                      <Button variant="outline" size="sm">
                        <BookOpen className="h-4 w-4 mr-1" />
                        Courses
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredDepartments.length === 0 && (
              <div className="text-center py-8">
                <Building className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-semibold">No departments found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search criteria.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
