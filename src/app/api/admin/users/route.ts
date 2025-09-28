import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { Role } from '@prisma/client'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== Role.ADMIN) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''
    const status = searchParams.get('status') || ''

    const skip = (page - 1) * limit

    const where = {
      AND: [
        search ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' as const } },
            { lastName: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ]
        } : {},
        role ? { role: role as Role } : {},
        // Add status filter when we have a status field in the User model
      ]
    }

    const [users, total] = await Promise.all([
      db.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          student: true,
          teacher: true,
        },
        orderBy: {
          createdAt: 'desc'
        }
      }),
      db.user.count({ where })
    ])

    const formattedUsers = users.map(user => ({
      id: user.id,
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      role: user.role,
      department: user.student?.department || user.teacher?.department || 'N/A',
      status: 'active', // You can add a status field to the User model
      createdAt: user.createdAt.toISOString(),
      lastLogin: user.updatedAt.toISOString(), // Use updatedAt as proxy for last login
      profilePicture: user.profilePicture,
      phoneNumber: user.phoneNumber,
    }))

    return NextResponse.json({
      users: formattedUsers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== Role.ADMIN) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const {
      firstName,
      lastName,
      email,
      password,
      role,
      phoneNumber,
      department,
      program,
      batch,
      designation,
      specialization,
    } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !password || !role || !department) {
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
    const bcrypt = require('bcryptjs')
    const hashedPassword = await bcrypt.hash(password, 12)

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
        },
      })

      // Create role-specific record
      if (role === 'STUDENT') {
        const studentId = `STU${Date.now()}`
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
        const employeeId = `EMP${Date.now()}`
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
          name: `${result.firstName} ${result.lastName}`,
          email: result.email,
          role: result.role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
