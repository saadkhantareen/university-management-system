'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  User, 
  Edit, 
  Save,
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Target,
  Settings
} from 'lucide-react'

// Mock student profile data
const mockProfile = {
  personalInfo: {
    firstName: 'Alice',
    lastName: 'Wilson',
    email: 'alice.wilson@student.university.edu',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '2002-05-15',
    address: '123 Student Avenue, University City, UC 12345',
    profilePicture: null
  },
  academicInfo: {
    studentId: 'STU2024001',
    department: 'Computer Science',
    program: 'Bachelor of Science in Computer Science',
    batch: '2024',
    semester: 3,
    enrollmentDate: '2024-01-15',
    advisor: 'Dr. Sarah Johnson',
    status: 'Active'
  },
  academicRecord: {
    currentGPA: 3.67,
    cumulativeGPA: 3.52,
    totalCredits: 51,
    completedCredits: 33,
    requiredCredits: 120,
    expectedGraduation: '2027-05-15'
  },
  emergencyContact: {
    name: 'John Wilson',
    relationship: 'Father',
    phone: '+1 (555) 987-6543',
    email: 'john.wilson@email.com'
  }
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState(mockProfile)

  const handleSave = () => {
    // In a real application, this would save to the backend
    setIsEditing(false)
    console.log('Profile saved:', profile)
  }

  const handleInputChange = (section: string, field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const getProgressPercentage = () => {
    return Math.round((profile.academicRecord.completedCredits / profile.academicRecord.requiredCredits) * 100)
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  return (
    <DashboardLayout title="My Profile" description="Manage your personal and academic information">
      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={profile.personalInfo.profilePicture || ''} />
                    <AvatarFallback className="text-lg">
                      {getInitials(profile.personalInfo.firstName, profile.personalInfo.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {profile.personalInfo.firstName} {profile.personalInfo.lastName}
                  </h2>
                  <p className="text-gray-600">{profile.academicInfo.studentId}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge variant="outline">{profile.academicInfo.program}</Badge>
                    <Badge className="bg-green-100 text-green-800">{profile.academicInfo.status}</Badge>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className="flex items-center"
              >
                {isEditing ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={profile.personalInfo.firstName}
                      onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={profile.personalInfo.lastName}
                      onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="flex">
                    <Mail className="h-5 w-5 mt-2.5 mr-3 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={profile.personalInfo.email}
                      onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="flex">
                    <Phone className="h-5 w-5 mt-2.5 mr-3 text-gray-400" />
                    <Input
                      id="phone"
                      value={profile.personalInfo.phone}
                      onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <div className="flex">
                    <Calendar className="h-5 w-5 mt-2.5 mr-3 text-gray-400" />
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={profile.personalInfo.dateOfBirth}
                      onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <div className="flex">
                    <MapPin className="h-5 w-5 mt-2.5 mr-3 text-gray-400" />
                    <Input
                      id="address"
                      value={profile.personalInfo.address}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Student ID</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.studentId}</p>
                  </div>
                  <div>
                    <Label>Department</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.department}</p>
                  </div>
                  <div>
                    <Label>Program</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.program}</p>
                  </div>
                  <div>
                    <Label>Batch</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.batch}</p>
                  </div>
                  <div>
                    <Label>Current Semester</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.semester}</p>
                  </div>
                  <div>
                    <Label>Academic Advisor</Label>
                    <p className="mt-1 text-sm font-medium">{profile.academicInfo.advisor}</p>
                  </div>
                </div>
                
                <div>
                  <Label>Enrollment Date</Label>
                  <p className="mt-1 text-sm font-medium">
                    {new Date(profile.academicInfo.enrollmentDate).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyName">Name</Label>
                    <Input
                      id="emergencyName"
                      value={profile.emergencyContact.name}
                      onChange={(e) => handleInputChange('emergencyContact', 'name', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyRelationship">Relationship</Label>
                    <Input
                      id="emergencyRelationship"
                      value={profile.emergencyContact.relationship}
                      onChange={(e) => handleInputChange('emergencyContact', 'relationship', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Phone</Label>
                    <Input
                      id="emergencyPhone"
                      value={profile.emergencyContact.phone}
                      onChange={(e) => handleInputChange('emergencyContact', 'phone', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyEmail">Email</Label>
                    <Input
                      id="emergencyEmail"
                      type="email"
                      value={profile.emergencyContact.email}
                      onChange={(e) => handleInputChange('emergencyContact', 'email', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Academic Progress & Stats */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5" />
                  Academic Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{profile.academicRecord.currentGPA}</div>
                  <p className="text-sm text-gray-600">Current GPA</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Degree Progress</span>
                      <span className="text-sm text-gray-600">{getProgressPercentage()}%</span>
                    </div>
                    <Progress value={getProgressPercentage()} className="h-3" />
                    <p className="text-xs text-gray-500 mt-1">
                      {profile.academicRecord.completedCredits} of {profile.academicRecord.requiredCredits} credits
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <p className="text-lg font-bold">{profile.academicRecord.cumulativeGPA}</p>
                      <p className="text-xs text-gray-600">Cumulative GPA</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">{profile.academicRecord.totalCredits}</p>
                      <p className="text-xs text-gray-600">Total Credits</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Target className="h-4 w-4 mr-2" />
                    Expected Graduation
                  </div>
                  <p className="font-medium">
                    {new Date(profile.academicRecord.expectedGraduation).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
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
                  <Settings className="mr-2 h-4 w-4" />
                  Account Settings
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Award className="mr-2 h-4 w-4" />
                  View Transcript
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Academic Calendar
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <User className="mr-2 h-4 w-4" />
                  Change Password
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
