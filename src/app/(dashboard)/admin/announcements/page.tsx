'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  MessageSquare, 
  Plus, 
  Search,
  Edit,
  Trash2,
  Send,
  Eye,
  AlertTriangle,
  Info,
  CheckCircle
} from 'lucide-react'

// Mock data
const mockAnnouncements = [
  {
    id: 1,
    title: 'Welcome to New Semester',
    content: 'Welcome back students! The new semester has begun. Please check your course schedules and ensure all registration requirements are met.',
    targetAudience: ['STUDENT'],
    priority: 'MEDIUM',
    status: 'published',
    createdBy: 'System Administrator',
    createdAt: '2024-01-15',
    views: 1245,
    type: 'general'
  },
  {
    id: 2,
    title: 'Midterm Exam Schedule Released',
    content: 'Midterm examinations will be held from March 1-15. Detailed schedule has been shared with students and faculty. Please check your individual schedules.',
    targetAudience: ['STUDENT', 'TEACHER'],
    priority: 'HIGH',
    status: 'published',
    createdBy: 'Academic Office',
    createdAt: '2024-01-20',
    views: 892,
    type: 'academic'
  },
  {
    id: 3,
    title: 'Faculty Meeting - Monthly Review',
    content: 'Monthly faculty meeting scheduled for February 5th at 2:00 PM in Conference Room A. Agenda includes curriculum updates and student feedback review.',
    targetAudience: ['TEACHER'],
    priority: 'MEDIUM',
    status: 'published',
    createdBy: 'Dean Office',
    createdAt: '2024-01-25',
    views: 45,
    type: 'meeting'
  },
  {
    id: 4,
    title: 'System Maintenance Notice',
    content: 'The university management system will undergo scheduled maintenance this weekend (Jan 28-29). Services may be temporarily unavailable.',
    targetAudience: ['STUDENT', 'TEACHER', 'ADMIN'],
    priority: 'HIGH',
    status: 'published',
    createdBy: 'IT Department',
    createdAt: '2024-01-26',
    views: 324,
    type: 'system'
  },
  {
    id: 5,
    title: 'New Library Resources Available',
    content: 'The library has acquired new digital resources and databases. Students can now access additional research materials through the online portal.',
    targetAudience: ['STUDENT'],
    priority: 'LOW',
    status: 'draft',
    createdBy: 'Library',
    createdAt: '2024-01-28',
    views: 0,
    type: 'resource'
  }
]

export default function AnnouncementsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [audienceFilter, setAudienceFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredAnnouncements = mockAnnouncements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAudience = audienceFilter === 'all' || announcement.targetAudience.includes(audienceFilter)
    const matchesPriority = priorityFilter === 'all' || announcement.priority === priorityFilter
    const matchesStatus = statusFilter === 'all' || announcement.status === statusFilter
    
    return matchesSearch && matchesAudience && matchesPriority && matchesStatus
  })

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return <Badge variant="destructive">High Priority</Badge>
      case 'MEDIUM':
        return <Badge variant="default">Medium Priority</Badge>
      case 'LOW':
        return <Badge variant="secondary">Low Priority</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-800">Published</Badge>
      case 'draft':
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>
      case 'archived':
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'MEDIUM':
        return <Info className="h-4 w-4 text-yellow-500" />
      case 'LOW':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  return (
    <DashboardLayout title="Announcements" description="Manage system-wide announcements and notifications">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Announcements</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockAnnouncements.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Published</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAnnouncements.filter(a => a.status === 'published').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Drafts</CardTitle>
              <Edit className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAnnouncements.filter(a => a.status === 'draft').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockAnnouncements.reduce((sum, a) => sum + a.views, 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Announcements Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Announcements</CardTitle>
                <CardDescription>Create and manage system announcements</CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Announcement
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search announcements..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={audienceFilter} onValueChange={setAudienceFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Audiences</SelectItem>
                  <SelectItem value="STUDENT">Students</SelectItem>
                  <SelectItem value="TEACHER">Teachers</SelectItem>
                  <SelectItem value="ADMIN">Admins</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="LOW">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Announcements List */}
            <div className="space-y-4">
              {filteredAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getPriorityIcon(announcement.priority)}
                          <h3 className="text-lg font-semibold">{announcement.title}</h3>
                          {getPriorityBadge(announcement.priority)}
                          {getStatusBadge(announcement.status)}
                        </div>
                        
                        <p className="text-gray-600 mb-3 line-clamp-2">{announcement.content}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500">
                          <div>
                            <span className="font-medium">Audience:</span>
                            <div className="mt-1">
                              {announcement.targetAudience.map((audience, index) => (
                                <Badge key={index} variant="outline" className="text-xs mr-1">
                                  {audience.toLowerCase()}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="font-medium">Created by:</span>
                            <p>{announcement.createdBy}</p>
                          </div>
                          <div>
                            <span className="font-medium">Created:</span>
                            <p>{announcement.createdAt}</p>
                          </div>
                          <div>
                            <span className="font-medium">Views:</span>
                            <p>{announcement.views.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {announcement.status === 'draft' && (
                          <Button variant="outline" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredAnnouncements.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-semibold">No announcements found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
