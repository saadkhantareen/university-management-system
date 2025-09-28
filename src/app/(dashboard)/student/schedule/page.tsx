'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Calendar, 
  Clock, 
  MapPin,
  Download,
  Filter,
  Users
} from 'lucide-react'

// Mock schedule data
const mockSchedule = {
  'Monday': [
    {
      id: 1,
      course: 'CS 301 - Database Systems',
      instructor: 'Dr. Smith',
      time: '09:00 - 10:30',
      room: 'Room 101',
      type: 'Lecture',
      color: 'bg-blue-100 border-blue-300 text-blue-800'
    },
    {
      id: 2,
      course: 'CS 302 - Algorithm Analysis',
      instructor: 'Dr. Wilson',
      time: '14:00 - 15:30',
      room: 'Room 203',
      type: 'Lecture',
      color: 'bg-green-100 border-green-300 text-green-800'
    }
  ],
  'Tuesday': [
    {
      id: 3,
      course: 'CS 405 - Web Development',
      instructor: 'Prof. Johnson',
      time: '11:00 - 12:30',
      room: 'Lab 205',
      type: 'Lab',
      color: 'bg-purple-100 border-purple-300 text-purple-800'
    }
  ],
  'Wednesday': [
    {
      id: 4,
      course: 'CS 301 - Database Systems',
      instructor: 'Dr. Smith',
      time: '09:00 - 10:30',
      room: 'Room 101',
      type: 'Lecture',
      color: 'bg-blue-100 border-blue-300 text-blue-800'
    },
    {
      id: 5,
      course: 'CS 302 - Algorithm Analysis',
      instructor: 'Dr. Wilson',
      time: '14:00 - 15:30',
      room: 'Room 203',
      type: 'Lecture',
      color: 'bg-green-100 border-green-300 text-green-800'
    }
  ],
  'Thursday': [
    {
      id: 6,
      course: 'CS 405 - Web Development',
      instructor: 'Prof. Johnson',
      time: '11:00 - 12:30',
      room: 'Lab 205',
      type: 'Lab',
      color: 'bg-purple-100 border-purple-300 text-purple-800'
    }
  ],
  'Friday': [
    {
      id: 7,
      course: 'CS 301 - Database Systems',
      instructor: 'Dr. Smith',
      time: '09:00 - 10:30',
      room: 'Room 101',
      type: 'Lecture',
      color: 'bg-blue-100 border-blue-300 text-blue-800'
    }
  ],
  'Saturday': [],
  'Sunday': []
}

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', 
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
]

const upcomingClasses = [
  {
    course: 'Database Systems',
    time: 'Today at 09:00 AM',
    room: 'Room 101',
    instructor: 'Dr. Smith',
    type: 'Lecture'
  },
  {
    course: 'Algorithm Analysis',
    time: 'Today at 02:00 PM',
    room: 'Room 203',
    instructor: 'Dr. Wilson',
    type: 'Lecture'
  },
  {
    course: 'Web Development',
    time: 'Tomorrow at 11:00 AM',
    room: 'Lab 205',
    instructor: 'Prof. Johnson',
    type: 'Lab'
  }
]

export default function SchedulePage() {
  const [selectedWeek, setSelectedWeek] = useState('current')
  const [viewMode, setViewMode] = useState('week')

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  const getTotalClasses = () => {
    return Object.values(mockSchedule).flat().length
  }

  const getTotalHours = () => {
    return Object.values(mockSchedule).flat().length * 1.5 // Assuming 1.5 hours per class
  }

  return (
    <DashboardLayout title="My Schedule" description="View your class schedule and upcoming sessions">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getTotalClasses()}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getTotalHours()}h</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockSchedule['Monday'].length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Class</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">09:00 AM</div>
              <p className="text-xs text-muted-foreground">Database Systems</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Weekly Schedule</CardTitle>
                    <CardDescription>Your class timetable for this week</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Select value={selectedWeek} onValueChange={setSelectedWeek}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current">This Week</SelectItem>
                        <SelectItem value="next">Next Week</SelectItem>
                        <SelectItem value="previous">Previous Week</SelectItem>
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
                <div className="grid grid-cols-8 gap-2">
                  {/* Header row */}
                  <div className="text-sm font-medium text-gray-500"></div>
                  {days.map(day => (
                    <div key={day} className="text-sm font-medium text-gray-900 text-center p-2">
                      {day.slice(0, 3)}
                    </div>
                  ))}

                  {/* Schedule grid */}
                  {timeSlots.map(time => (
                    <div key={time} className="contents">
                      <div className="text-sm text-gray-500 p-2 border-r">
                        {time}
                      </div>
                      {days.map(day => {
                        const classesAtTime = mockSchedule[day].filter(cls => 
                          cls.time.startsWith(time.slice(0, 2))
                        )
                        
                        return (
                          <div key={`${day}-${time}`} className="p-1 border border-gray-100 min-h-[60px]">
                            {classesAtTime.map(cls => (
                              <div
                                key={cls.id}
                                className={`p-2 rounded text-xs border ${cls.color} mb-1`}
                              >
                                <p className="font-medium truncate">{cls.course.split(' - ')[1]}</p>
                                <p className="truncate">{cls.room}</p>
                              </div>
                            ))}
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Classes */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Classes</CardTitle>
                <CardDescription>Your next few classes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingClasses.map((cls, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="p-2 bg-blue-100 rounded-full">
                        <Clock className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{cls.course}</h4>
                        <p className="text-sm text-gray-600">{cls.instructor}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {cls.room}
                        </div>
                        <p className="text-xs font-medium text-blue-600 mt-1">{cls.time}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {cls.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Full Calendar
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Schedule
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Clock className="mr-2 h-4 w-4" />
                  Set Reminders
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
