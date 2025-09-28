import { Role, StudentStatus, EnrollmentStatus, AttendanceStatus, ExamType, SubmissionType, Priority } from '@prisma/client'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: Role
  profilePicture?: string | null
  phoneNumber?: string | null
  address?: string | null
  dateOfBirth?: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface Student {
  id: string
  userId: string
  studentId: string
  department: string
  program: string
  batch: string
  semester: number
  enrollmentDate: Date
  status: StudentStatus
  user?: User
}

export interface Teacher {
  id: string
  userId: string
  employeeId: string
  department: string
  designation: string
  joiningDate: Date
  specialization?: string | null
  user?: User
}

export interface Course {
  id: string
  courseCode: string
  courseName: string
  creditHours: number
  department: string
  description?: string | null
  prerequisites?: any
}

export interface Section {
  id: string
  courseId: string
  teacherId: string
  sectionName: string
  semester: number
  year: number
  maxStudents: number
  schedule: any
  room?: string | null
  course?: Course
  teacher?: Teacher
  enrollments?: Enrollment[]
}

export interface Enrollment {
  id: string
  studentId: string
  sectionId: string
  enrollmentDate: Date
  status: EnrollmentStatus
  grade?: string | null
  gradePoints?: number | null
  student?: Student
  section?: Section
}

export interface Attendance {
  id: string
  sectionId: string
  studentId: string
  date: Date
  status: AttendanceStatus
  markedBy: string
  section?: Section
  student?: Student
}

export interface Assignment {
  id: string
  sectionId: string
  title: string
  description?: string | null
  dueDate: Date
  totalMarks: number
  fileUrl?: string | null
  createdBy: string
  createdAt: Date
  section?: Section
}

export interface Quiz {
  id: string
  sectionId: string
  title: string
  duration: number
  totalMarks: number
  scheduledDate: Date
  createdBy: string
  createdAt: Date
  section?: Section
}

export interface Exam {
  id: string
  sectionId: string
  examType: ExamType
  date: Date
  totalMarks: number
  venue?: string | null
  section?: Section
}

export interface Submission {
  id: string
  studentId: string
  submissionType: SubmissionType
  assignmentId?: string | null
  quizId?: string | null
  examId?: string | null
  fileUrl?: string | null
  submittedAt: Date
  marks?: number | null
  feedback?: string | null
  student?: Student
  assignment?: Assignment
  quiz?: Quiz
  exam?: Exam
}

export interface Resource {
  id: string
  sectionId: string
  title: string
  description?: string | null
  fileUrl: string
  uploadedBy: string
  uploadedAt: Date
  section?: Section
}

export interface Announcement {
  id: string
  title: string
  content: string
  targetAudience: any
  createdBy: string
  priority: Priority
  createdAt: Date
}

// Dashboard Statistics Types
export interface StudentStats {
  totalCourses: number
  completedAssignments: number
  pendingAssignments: number
  averageAttendance: number
  currentGPA: number
  totalCredits: number
}

export interface TeacherStats {
  totalSections: number
  totalStudents: number
  pendingGrading: number
  todayClasses: number
  avgClassAttendance: number
}

export interface AdminStats {
  totalStudents: number
  totalTeachers: number
  totalCourses: number
  activeSections: number
  graduationRate: number
  departmentStats: { department: string; count: number }[]
}

// Form Types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  role: Role
  phoneNumber?: string
  dateOfBirth?: Date
  // Role-specific fields
  department?: string
  program?: string
  batch?: string
  designation?: string
  specialization?: string
}

export interface CourseForm {
  courseCode: string
  courseName: string
  creditHours: number
  department: string
  description?: string
  prerequisites?: string[]
}

export interface SectionForm {
  courseId: string
  teacherId: string
  sectionName: string
  semester: number
  year: number
  maxStudents: number
  schedule: {
    day: string
    startTime: string
    endTime: string
    room?: string
  }[]
}

export interface AssignmentForm {
  title: string
  description?: string
  dueDate: Date
  totalMarks: number
  file?: File
}

export interface AttendanceRecord {
  studentId: string
  status: AttendanceStatus
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Filter and Search Types
export interface SearchFilters {
  search?: string
  department?: string
  semester?: number
  year?: number
  status?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}
