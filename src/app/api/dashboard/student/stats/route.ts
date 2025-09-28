import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { Role, AttendanceStatus, EnrollmentStatus } from '@prisma/client'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== Role.STUDENT) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get student record
    const student = await db.student.findUnique({
      where: { userId: session.user.id },
      include: {
        enrollments: {
          where: { status: EnrollmentStatus.ENROLLED },
          include: {
            section: {
              include: {
                course: true
              }
            }
          }
        }
      }
    })

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Get current semester enrollments
    const currentEnrollments = student.enrollments.filter(
      enrollment => enrollment.section.semester === student.semester
    )

    // Calculate total courses
    const totalCourses = currentEnrollments.length

    // Get assignments for enrolled sections
    const sectionIds = currentEnrollments.map(e => e.sectionId)
    
    const [assignments, submissions, attendanceRecords] = await Promise.all([
      // Get all assignments for enrolled sections
      db.assignment.findMany({
        where: {
          sectionId: { in: sectionIds }
        }
      }),
      
      // Get student submissions
      db.submission.findMany({
        where: {
          studentId: student.id,
          submissionType: 'ASSIGNMENT'
        }
      }),
      
      // Get attendance records
      db.attendance.findMany({
        where: {
          studentId: student.id,
          sectionId: { in: sectionIds }
        }
      })
    ])

    // Calculate assignment statistics
    const totalAssignments = assignments.length
    const completedAssignments = submissions.length
    const pendingAssignments = totalAssignments - completedAssignments

    // Calculate attendance percentage
    const totalClasses = attendanceRecords.length
    const presentClasses = attendanceRecords.filter(
      record => record.status === AttendanceStatus.PRESENT
    ).length
    const averageAttendance = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0

    // Calculate GPA (simplified - using gradePoints from enrollments)
    const enrollmentsWithGrades = currentEnrollments.filter(e => e.gradePoints !== null)
    const totalCreditHours = enrollmentsWithGrades.reduce(
      (sum, e) => sum + e.section.course.creditHours, 0
    )
    const totalGradePoints = enrollmentsWithGrades.reduce(
      (sum, e) => sum + (e.gradePoints! * e.section.course.creditHours), 0
    )
    const currentGPA = totalCreditHours > 0 ? totalGradePoints / totalCreditHours : 0

    // Calculate total credits for current semester
    const totalCredits = currentEnrollments.reduce(
      (sum, e) => sum + e.section.course.creditHours, 0
    )

    const stats = {
      totalCourses,
      completedAssignments,
      pendingAssignments,
      averageAttendance,
      currentGPA: parseFloat(currentGPA.toFixed(2)),
      totalCredits
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching student stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
