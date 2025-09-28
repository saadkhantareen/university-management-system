'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { 
  BookOpen, 
  Calendar, 
  GraduationCap, 
  Home, 
  Menu, 
  Users, 
  FileText, 
  BarChart3,
  Settings,
  LogOut,
  User,
  Clock,
  Award,
  MessageSquare,
  Upload,
  CheckSquare
} from 'lucide-react'
import { Role } from '@prisma/client'

interface SidebarProps {
  userRole: Role
  onSignOut: () => void
}

const sidebarItems = {
  STUDENT: [
    { icon: Home, label: 'Dashboard', href: '/student' },
    { icon: BookOpen, label: 'My Courses', href: '/student/courses' },
    { icon: Calendar, label: 'Schedule', href: '/student/schedule' },
    { icon: CheckSquare, label: 'Assignments', href: '/student/assignments' },
    { icon: Clock, label: 'Attendance', href: '/student/attendance' },
    { icon: Award, label: 'Grades', href: '/student/grades' },
    { icon: FileText, label: 'Resources', href: '/student/resources' },
    { icon: MessageSquare, label: 'Announcements', href: '/student/announcements' },
    { icon: User, label: 'Profile', href: '/student/profile' },
  ],
  TEACHER: [
    { icon: Home, label: 'Dashboard', href: '/teacher' },
    { icon: BookOpen, label: 'My Sections', href: '/teacher/sections' },
    { icon: Users, label: 'Students', href: '/teacher/students' },
    { icon: Clock, label: 'Attendance', href: '/teacher/attendance' },
    { icon: CheckSquare, label: 'Assignments', href: '/teacher/assignments' },
    { icon: Award, label: 'Grading', href: '/teacher/grading' },
    { icon: Upload, label: 'Resources', href: '/teacher/resources' },
    { icon: BarChart3, label: 'Analytics', href: '/teacher/analytics' },
    { icon: MessageSquare, label: 'Announcements', href: '/teacher/announcements' },
    { icon: User, label: 'Profile', href: '/teacher/profile' },
  ],
  ADMIN: [
    { icon: Home, label: 'Dashboard', href: '/admin' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: BookOpen, label: 'Courses', href: '/admin/courses' },
    { icon: GraduationCap, label: 'Departments', href: '/admin/departments' },
    { icon: Calendar, label: 'Academic Calendar', href: '/admin/calendar' },
    { icon: BarChart3, label: 'Reports', href: '/admin/reports' },
    { icon: MessageSquare, label: 'Announcements', href: '/admin/announcements' },
    { icon: Settings, label: 'Settings', href: '/admin/settings' },
  ],
}

export function Sidebar({ userRole, onSignOut }: SidebarProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const items = sidebarItems[userRole] || []

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center border-b px-4">
        <GraduationCap className="h-6 w-6 mr-2 text-blue-600" />
        <span className="font-semibold">UMS</span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              )}
              onClick={() => setOpen(false)}
            >
              <Icon className="mr-3 h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={onSignOut}
        >
          <LogOut className="mr-3 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop sidebar */}
      <div className="hidden md:block w-72 bg-white border-r">
        <SidebarContent />
      </div>
    </>
  )
}
