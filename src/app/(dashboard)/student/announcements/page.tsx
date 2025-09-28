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
  Search,
  Filter,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle,
  Bell,
  Eye,
  Archive
} from 'lucide-react'

// Mock announcements data
const mockAnnouncements = [
  {
    id: 1,
    title: 'Midterm Exam Schedule Released',
    content: 'The midterm examination schedule for all courses has been released. Please check your individual course pages for specific dates and times. All exams will be held from March 1-15, 2024. Make sure to review the examination guidelines and prepare accordingly.',
    priority: 'HIGH',
    category: 'academic',
    source: 'Academic Office',
    createdAt: '2024-01-20',
    isRead: false,
    targetCourses: ['CS 301', 'CS 405', 'CS 302'],
    expiresAt: '2024-03-15'
  },
  {
    id: 2,
    title: 'Welcome to New Semester',
    content: 'Welcome back to the Spring 2024 semester! We hope you had a restful break. Please ensure that you have completed your course registration and have access to all required materials. If you need any assistance, contact the student services office.',
    priority: 'MEDIUM',
    category: 'general',
    source: 'Student Services',
    createdAt: '2024-01-15',
    isRead: true,
    targetCourses: [],
    expiresAt: null
  },
  {
    id: 3,
    title: 'Library Digital Resources Update',
    content: 'The university library has acquired new digital resources and databases for research. Students now have access to additional academic journals and research papers. Visit the library website to explore these new resources.',
    priority: 'LOW',
    category: 'resources',
    source: 'University Library',
    createdAt: '2024-01-25',
    isRead: false,
    targetCourses: [],
    expiresAt: null
  },
  {
    id: 4,
    title: 'System Maintenance Notice',
    content: 'The university management system will undergo scheduled maintenance this weekend (January 28-29). Some services may be temporarily unavailable during this time. We apologize for any inconvenience.',
    priority: 'HIGH',
    category: 'system',
    source: 'IT Department',
    createdAt: '2024-01-26',
    isRead: true,
    targetCourses: [],
    expiresAt: '2024-01-30'
  },
  {
    id: 5,
    title: 'CS 405 Assignment Due Date Extended',
    content: 'Due to technical difficulties with the submission system, the due date for Assignment 2 in Web Development (CS 405) has been extended by 3 days. New due date is February 23, 2024.',
    priority: 'MEDIUM',
    category: 'assignment',
    source: 'Prof. Johnson',
    createdAt: '2024-01-28',
    isRead: false,
    targetCourses: ['CS 405'],
    expiresAt: '2024-02-23'
  },
  {
    id: 6,
    title: 'Career Fair Registration Open',
    content: 'Registration is now open for the Spring Career Fair scheduled for March 10, 2024. This is a great opportunity to connect with potential employers. Register early as spots are limited.',
    priority: 'MEDIUM',
    category: 'event',
    source: 'Career Services',
    createdAt: '2024-01-22',
    isRead: false,
    targetCourses: [],
    expiresAt: '2024-03-10'
  }
]

export default function AnnouncementsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [readFilter, setReadFilter] = useState('all')

  const filteredAnnouncements = mockAnnouncements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.source.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPriority = priorityFilter === 'all' || announcement.priority === priorityFilter
    const matchesCategory = categoryFilter === 'all' || announcement.category === categoryFilter
    const matchesRead = readFilter === 'all' || 
                       (readFilter === 'read' && announcement.isRead) ||
                       (readFilter === 'unread' && !announcement.isRead)
    
    return matchesSearch && matchesPriority && matchesCategory && matchesRead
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

  const getCategoryBadge = (category: string) => {
    const colors = {
      'academic': 'bg-blue-100 text-blue-800',
      'assignment': 'bg-green-100 text-green-800',
      'event': 'bg-purple-100 text-purple-800',
      'system': 'bg-orange-100 text-orange-800',
      'resources': 'bg-cyan-100 text-cyan-800',
      'general': 'bg-gray-100 text-gray-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getUnreadCount = () => {
    return mockAnnouncements.filter(a => !a.isRead).length
  }

  const getUrgentCount = () => {
    return mockAnnouncements.filter(a => a.priority === 'HIGH' && !a.isRead).length
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const isExpiring = (expiresAt: string | null) => {
    if (!expiresAt) return false
    const expireDate = new Date(expiresAt)
    const today = new Date()
    const diffTime = expireDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays <= 7 && diffDays > 0
  }

  return (
    <DashboardLayout title="Announcements" description="Stay updated with important announcements and notifications">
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
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getUnreadCount()}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getUrgentCount()}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">New announcements</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>All Announcements</CardTitle>
                <CardDescription>Stay informed with the latest updates</CardDescription>
              </div>
              <Button variant="outline">
                <Archive className="mr-2 h-4 w-4" />
                Mark All Read
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search announcements..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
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
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="resources">Resources</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
              <Select value={readFilter} onValueChange={setReadFilter}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="unread">Unread</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Announcements List */}
            <div className="space-y-4">
              {filteredAnnouncements.map((announcement) => (
                <Card 
                  key={announcement.id} 
                  className={`hover:shadow-md transition-shadow ${
                    !announcement.isRead ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getPriorityIcon(announcement.priority)}
                        <div>
                          <h3 className={`text-lg font-semibold ${!announcement.isRead ? 'text-blue-900' : 'text-gray-900'}`}>
                            {announcement.title}
                            {!announcement.isRead && (
                              <span className="ml-2 inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                            )}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            {getPriorityBadge(announcement.priority)}
                            <Badge className={getCategoryBadge(announcement.category)} variant="outline">
                              {announcement.category}
                            </Badge>
                            {isExpiring(announcement.expiresAt) && (
                              <Badge variant="destructive" className="text-xs">
                                Expiring Soon
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>{formatDate(announcement.createdAt)}</p>
                        <p className="text-xs">{announcement.source}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {announcement.content}
                    </p>
                    
                    {announcement.targetCourses.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-600 mb-2">Related Courses:</p>
                        <div className="flex flex-wrap gap-1">
                          {announcement.targetCourses.map((course, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {announcement.expiresAt && (
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <Clock className="h-4 w-4 mr-1" />
                        {isExpiring(announcement.expiresAt) ? (
                          <span className="text-red-600 font-medium">
                            Expires {formatDate(announcement.expiresAt)}
                          </span>
                        ) : (
                          <span>Expires {formatDate(announcement.expiresAt)}</span>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center text-sm text-gray-500">
                        <Eye className="h-4 w-4 mr-1" />
                        {announcement.isRead ? 'Read' : 'Unread'}
                      </div>
                      <Button 
                        variant={announcement.isRead ? "outline" : "default"}
                        size="sm"
                      >
                        {announcement.isRead ? 'Mark Unread' : 'Mark as Read'}
                      </Button>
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
