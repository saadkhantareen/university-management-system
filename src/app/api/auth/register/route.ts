import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateStudentId, generateEmployeeId } from '@/lib/utils'
import { Role } from '@prisma/client'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      email,
      password,
      firstName,
      lastName,
      role,
      phoneNumber,
      department,
      program,
      batch,
      designation,
      specialization,
    } = body

    // Validate required fields
    if (!email || !password || !firstName || !lastName || !role || !department) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user with transaction to ensure consistency
    const result = await db.$transaction(async (tx) => {
      // Create user
      const user = await tx.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName,
          lastName,
          role: role as Role,
          phoneNumber: phoneNumber || null,
          department,
        },
      })

      // Create role-specific record
      if (role === 'STUDENT') {
        const studentId = generateStudentId()
        await tx.student.create({
          data: {
            userId: user.id,
            studentId,
            department,
            program: program || '',
            batch: batch || '',
            semester: 1,
            enrollmentDate: new Date(),
          },
        })
      } else if (role === 'TEACHER') {
        const employeeId = generateEmployeeId()
        await tx.teacher.create({
          data: {
            userId: user.id,
            employeeId,
            department,
            designation: designation || '',
            joiningDate: new Date(),
            specialization: specialization || null,
          },
        })
      }

      return user
    })

    return NextResponse.json(
      {
        message: 'User created successfully',
        user: {
          id: result.id,
          email: result.email,
          firstName: result.firstName,
          lastName: result.lastName,
          role: result.role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
