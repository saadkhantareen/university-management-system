'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Calendar, 
  Plus, 
  Search,
  Edit,
  Trash2,
  Clock,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'

// Mock data
const mockEvents = [
  {
    id: 1,
    title: 'Spring Semester Begins',
    type: 'semester',
    date: '2024-02-01',
    endDate: null,
    description: 'First day of Spring 2024 semester',
    status: 'upcoming',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Registration Deadline',
    type: 'registration',
    date: '2024-01-25',
    endDate: null,
    description: 'Last day for course registration',
    status: 'upcoming',
    priority: 'high'
  },
  {
    id: 3,
    title: 'Midterm Examinations',
    type: 'exam',
    date: '2024-03-15',
    endDate: '2024-03-22',
    description: 'Midterm examination period for all courses',
    status: 'upcoming',
    priority: 'medium'
  },
  {
    id: 4,
    title: 'Spring Break',
    type: 'holiday',
    date: '2024-03-25',
    endDate: '2024-04-01',
    description: 'University closed for spring break',
    status: 'upcoming',
    priority: 'low'
  },
  {
    id: 5,
    title: 'Final Examinations',
    type: 'exam',
    date: '2024-05-15',
    endDate: '2024-05-25',
    description: 'Final examination period',
    status: 'upcoming',
    priority: 'high'
  },
  {
    id: 6,
    title: 'Graduation Ceremony',
    type: 'ceremony',
    date: '2024-06-10',
    endDate: null,
    description: 'Annual graduation ceremony',
    status: 'upcoming',
    priority: 'medium'
  },
  {
    id: 7,
    title: 'Fall Semester Registration',
    type: 'registration',
    date: '2024-07-01',
    endDate: '2024-08-15',
    description: 'Registration period for Fall 2024 semester',
    status: 'upcoming',
    priority: 'medium'
  }
]

const eventTypes = [
  { value: 'all', label: 'All Events' },
  { value: 'semester', label: 'Semester' },
  { value: 'registration', label: 'Registration' },
  { value: 'exam', label: 'Examinations' },
  { value: 'holiday', label: 'Holidays' },
  { value: 'ceremony', label: 'Ceremonies' }
]

export default function CalendarPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === 'all' || event.type === typeFilter
    const matchesPriority = priorityFilter === 'all' || event.priority === priorityFilter
    
    return matchesSearch && matchesType && matchesPriority
  })

  const getTypeBadge = (type: string) => {
    const badges = {
      semester: <Badge className="bg-blue-100 text-blue-800">Semester</Badge>,
      registration: <Badge className="bg-green-100 text-green-800">Registration</Badge>,
      exam: <Badge className="bg-red-100 text-red-800">Examination</Badge>,
      holiday: <Badge className="bg-purple-100 text-purple-800">Holiday</Badge>,
      ceremony: <Badge className="bg-yellow-100 text-yellow-800">Ceremony</Badge>
    }
    return badges[type as keyof typeof badges] || <Badge variant="outline">{type}</Badge>
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'low':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  const formatDateRange = (startDate: string, endDate: string | null) => {
    const start = new Date(startDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
    
    if (!endDate) return start
    
    const end = new Date(endDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
    
    return `${start} - ${end}`
  }

  return (
    <DashboardLayout title="Academic Calendar" description="Manage academic events and important dates">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockEvents.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockEvents.filter(e => e.priority === 'high').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockEvents.filter(e => e.status === 'upcoming').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Calendar Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Academic Calendar</CardTitle>
                <CardDescription>Manage academic events and important dates</CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Event
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Events List */}
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getPriorityIcon(event.priority)}
                          <h3 className="text-lg font-semibold">{event.title}</h3>
                          {getTypeBadge(event.type)}
                        </div>
                        <p className="text-gray-600 mb-3">{event.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-2" />
                          {formatDateRange(event.date, event.endDate)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-8">
                <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-semibold">No events found</h3>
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
