'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Download, 
  Search,
  Filter,
  Eye,
  Video,
  Link as LinkIcon,
  Image,
  Archive,
  Clock,
  User
} from 'lucide-react'

// Mock resources data
const mockResources = [
  {
    id: 1,
    title: 'Database Design Fundamentals',
    description: 'Comprehensive guide to database design principles and ER modeling',
    course: 'CS 301 - Database Systems',
    courseCode: 'CS 301',
    type: 'pdf',
    fileSize: '2.4 MB',
    uploadedBy: 'Dr. Smith',
    uploadedAt: '2024-01-15',
    category: 'lecture-notes',
    downloads: 45,
    tags: ['database', 'er-model', 'normalization']
  },
  {
    id: 2,
    title: 'SQL Query Examples',
    description: 'Collection of SQL queries with explanations and practice exercises',
    course: 'CS 301 - Database Systems',
    courseCode: 'CS 301',
    type: 'pdf',
    fileSize: '1.8 MB',
    uploadedBy: 'Dr. Smith',
    uploadedAt: '2024-01-20',
    category: 'assignments',
    downloads: 38,
    tags: ['sql', 'queries', 'practice']
  },
  {
    id: 3,
    title: 'React Components Tutorial',
    description: 'Step-by-step tutorial on building React components',
    course: 'CS 405 - Web Development',
    courseCode: 'CS 405',
    type: 'video',
    fileSize: '156 MB',
    uploadedBy: 'Prof. Johnson',
    uploadedAt: '2024-01-18',
    category: 'tutorials',
    downloads: 52,
    tags: ['react', 'components', 'javascript']
  },
  {
    id: 4,
    title: 'Algorithm Complexity Cheat Sheet',
    description: 'Quick reference for time and space complexity of common algorithms',
    course: 'CS 302 - Algorithm Analysis',
    courseCode: 'CS 302',
    type: 'pdf',
    fileSize: '1.2 MB',
    uploadedBy: 'Dr. Wilson',
    uploadedAt: '2024-01-22',
    category: 'reference',
    downloads: 67,
    tags: ['algorithms', 'complexity', 'reference']
  },
  {
    id: 5,
    title: 'Project Requirements Document',
    description: 'Detailed requirements for the final project including rubric',
    course: 'CS 405 - Web Development',
    courseCode: 'CS 405',
    type: 'pdf',
    fileSize: '890 KB',
    uploadedBy: 'Prof. Johnson',
    uploadedAt: '2024-01-25',
    category: 'assignments',
    downloads: 29,
    tags: ['project', 'requirements', 'rubric']
  },
  {
    id: 6,
    title: 'Database Schema Examples',
    description: 'Real-world database schema examples from various industries',
    course: 'CS 301 - Database Systems',
    courseCode: 'CS 301',
    type: 'zip',
    fileSize: '5.2 MB',
    uploadedBy: 'Dr. Smith',
    uploadedAt: '2024-01-28',
    category: 'examples',
    downloads: 23,
    tags: ['schema', 'examples', 'industry']
  }
]

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'lecture-notes', label: 'Lecture Notes' },
  { value: 'assignments', label: 'Assignments' },
  { value: 'tutorials', label: 'Tutorials' },
  { value: 'reference', label: 'Reference' },
  { value: 'examples', label: 'Examples' }
]

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedType, setSelectedType] = useState('all')

  const filteredResources = mockResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCourse = selectedCourse === 'all' || resource.courseCode === selectedCourse
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    const matchesType = selectedType === 'all' || resource.type === selectedType
    
    return matchesSearch && matchesCourse && matchesCategory && matchesType
  })

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="h-5 w-5 text-red-500" />
      case 'video': return <Video className="h-5 w-5 text-blue-500" />
      case 'zip': return <Archive className="h-5 w-5 text-purple-500" />
      case 'image': return <Image className="h-5 w-5 text-green-500" />
      case 'link': return <LinkIcon className="h-5 w-5 text-blue-500" />
      default: return <FileText className="h-5 w-5 text-gray-500" />
    }
  }

  const getCategoryBadge = (category: string) => {
    const colors = {
      'lecture-notes': 'bg-blue-100 text-blue-800',
      'assignments': 'bg-green-100 text-green-800',
      'tutorials': 'bg-purple-100 text-purple-800',
      'reference': 'bg-yellow-100 text-yellow-800',
      'examples': 'bg-orange-100 text-orange-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const uniqueCourses = [...new Set(mockResources.map(r => r.courseCode))]

  return (
    <DashboardLayout title="Course Resources" description="Access and download course materials and resources">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockResources.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloaded</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockResources.reduce((sum, r) => sum + r.downloads, 0)}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">New resources</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">File Size</CardTitle>
              <Archive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">167</div>
              <p className="text-xs text-muted-foreground">MB total</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Browse Resources</CardTitle>
            <CardDescription>Search and filter course materials</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources, descriptions, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  {uniqueCourses.map(course => (
                    <SelectItem key={course} value={course}>{course}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="zip">Archive</SelectItem>
                  <SelectItem value="link">Link</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      {getFileIcon(resource.type)}
                      <Badge className={getCategoryBadge(resource.category)} variant="outline">
                        {resource.category.replace('-', ' ')}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {resource.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {resource.description}
                    </p>
                    
                    <div className="space-y-2 text-xs text-gray-500">
                      <div className="flex justify-between">
                        <span>Course:</span>
                        <span className="font-medium">{resource.courseCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Size:</span>
                        <span className="font-medium">{resource.fileSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Downloads:</span>
                        <span className="font-medium">{resource.downloads}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Uploaded:</span>
                        <span className="font-medium">{resource.uploadedAt}</span>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <User className="h-3 w-3 mr-1" />
                        {resource.uploadedBy}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {resource.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-8">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-semibold">No resources found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Resources */}
        <Card>
          <CardHeader>
            <CardTitle>Recently Added</CardTitle>
            <CardDescription>Latest resources from your courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockResources.slice(0, 3).map((resource) => (
                <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getFileIcon(resource.type)}
                    <div>
                      <p className="font-medium text-gray-900">{resource.title}</p>
                      <p className="text-sm text-gray-600">{resource.courseCode} • {resource.fileSize}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getCategoryBadge(resource.category)} variant="outline">
                      {resource.category.replace('-', ' ')}
                    </Badge>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
