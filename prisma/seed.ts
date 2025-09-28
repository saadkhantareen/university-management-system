import { PrismaClient, Role, StudentStatus, EnrollmentStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Hash password for all users
  const hashedPassword = await bcrypt.hash('password123', 12)

  // Create Admin User
  const admin = await prisma.user.create({
    data: {
      email: 'admin@university.edu',
      password: hashedPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: Role.ADMIN,
      phoneNumber: '+1234567890',
      address: '123 University Ave',
    },
  })

  // Create Teacher Users
  const teacher1 = await prisma.user.create({
    data: {
      email: 'john.smith@university.edu',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Smith',
      role: Role.TEACHER,
      phoneNumber: '+1234567891',
      address: '456 Faculty St',
      teacher: {
        create: {
          employeeId: 'EMP001',
          department: 'Computer Science',
          designation: 'Professor',
          joiningDate: new Date('2020-01-15'),
          specialization: 'Database Systems',
        },
      },
    },
    include: { teacher: true },
  })

  const teacher2 = await prisma.user.create({
    data: {
      email: 'jane.johnson@university.edu',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Johnson',
      role: Role.TEACHER,
      phoneNumber: '+1234567892',
      address: '789 Faculty Ave',
      teacher: {
        create: {
          employeeId: 'EMP002',
          department: 'Computer Science',
          designation: 'Assistant Professor',
          joiningDate: new Date('2021-08-20'),
          specialization: 'Web Development',
        },
      },
    },
    include: { teacher: true },
  })

  // Create Student Users
  const student1 = await prisma.user.create({
    data: {
      email: 'alice.wilson@student.university.edu',
      password: hashedPassword,
      firstName: 'Alice',
      lastName: 'Wilson',
      role: Role.STUDENT,
      phoneNumber: '+1234567893',
      address: '321 Student Dr',
      dateOfBirth: new Date('2002-05-15'),
      student: {
        create: {
          studentId: 'STU2024001',
          department: 'Computer Science',
          program: 'Bachelor of Science in Computer Science',
          batch: '2024',
          semester: 3,
          enrollmentDate: new Date('2024-01-15'),
          status: StudentStatus.ACTIVE,
        },
      },
    },
    include: { student: true },
  })

  const student2 = await prisma.user.create({
    data: {
      email: 'bob.brown@student.university.edu',
      password: hashedPassword,
      firstName: 'Bob',
      lastName: 'Brown',
      role: Role.STUDENT,
      phoneNumber: '+1234567894',
      address: '654 Student Ave',
      dateOfBirth: new Date('2001-11-22'),
      student: {
        create: {
          studentId: 'STU2024002',
          department: 'Computer Science',
          program: 'Bachelor of Science in Computer Science',
          batch: '2024',
          semester: 3,
          enrollmentDate: new Date('2024-01-15'),
          status: StudentStatus.ACTIVE,
        },
      },
    },
    include: { student: true },
  })

  // Create Courses
  const course1 = await prisma.course.create({
    data: {
      courseCode: 'CS301',
      courseName: 'Database Systems',
      creditHours: 3,
      department: 'Computer Science',
      description: 'Introduction to database design and management systems.',
      prerequisites: JSON.stringify(['CS201', 'CS202']),
    },
  })

  const course2 = await prisma.course.create({
    data: {
      courseCode: 'CS405',
      courseName: 'Web Development',
      creditHours: 4,
      department: 'Computer Science',
      description: 'Modern web development using current technologies.',
      prerequisites: JSON.stringify(['CS301']),
    },
  })

  const course3 = await prisma.course.create({
    data: {
      courseCode: 'CS302',
      courseName: 'Algorithm Analysis',
      creditHours: 3,
      department: 'Computer Science',
      description: 'Analysis and design of computer algorithms.',
      prerequisites: JSON.stringify(['CS201']),
    },
  })

  // Create Sections
  const section1 = await prisma.section.create({
    data: {
      courseId: course1.id,
      teacherId: teacher1.teacher!.id,
      sectionName: 'Section A',
      semester: 3,
      year: 2024,
      maxStudents: 30,
      schedule: JSON.stringify([
        { day: 'Monday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
        { day: 'Wednesday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
        { day: 'Friday', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
      ]),
      room: 'Room 101',
    },
  })

  const section2 = await prisma.section.create({
    data: {
      courseId: course2.id,
      teacherId: teacher2.teacher!.id,
      sectionName: 'Section A',
      semester: 3,
      year: 2024,
      maxStudents: 25,
      schedule: JSON.stringify([
        { day: 'Tuesday', startTime: '11:00', endTime: '12:30', room: 'Lab 205' },
        { day: 'Thursday', startTime: '11:00', endTime: '12:30', room: 'Lab 205' },
      ]),
      room: 'Lab 205',
    },
  })

  const section3 = await prisma.section.create({
    data: {
      courseId: course3.id,
      teacherId: teacher1.teacher!.id,
      sectionName: 'Section A',
      semester: 3,
      year: 2024,
      maxStudents: 35,
      schedule: JSON.stringify([
        { day: 'Monday', startTime: '14:00', endTime: '15:30', room: 'Room 203' },
        { day: 'Wednesday', startTime: '14:00', endTime: '15:30', room: 'Room 203' },
      ]),
      room: 'Room 203',
    },
  })

  // Create Enrollments
  await prisma.enrollment.create({
    data: {
      studentId: student1.student!.id,
      sectionId: section1.id,
      status: EnrollmentStatus.ENROLLED,
    },
  })

  await prisma.enrollment.create({
    data: {
      studentId: student1.student!.id,
      sectionId: section2.id,
      status: EnrollmentStatus.ENROLLED,
    },
  })

  await prisma.enrollment.create({
    data: {
      studentId: student1.student!.id,
      sectionId: section3.id,
      status: EnrollmentStatus.ENROLLED,
    },
  })

  await prisma.enrollment.create({
    data: {
      studentId: student2.student!.id,
      sectionId: section1.id,
      status: EnrollmentStatus.ENROLLED,
    },
  })

  await prisma.enrollment.create({
    data: {
      studentId: student2.student!.id,
      sectionId: section2.id,
      status: EnrollmentStatus.ENROLLED,
    },
  })

  // Create Assignments
  await prisma.assignment.create({
    data: {
      sectionId: section1.id,
      title: 'Database Design Assignment',
      description: 'Design a database schema for an e-commerce application.',
      dueDate: new Date('2024-02-15'),
      totalMarks: 100,
      createdBy: teacher1.id,
    },
  })

  await prisma.assignment.create({
    data: {
      sectionId: section2.id,
      title: 'React Web Application',
      description: 'Build a complete web application using React and Node.js.',
      dueDate: new Date('2024-02-20'),
      totalMarks: 150,
      createdBy: teacher2.id,
    },
  })

  // Create Announcements
  await prisma.announcement.create({
    data: {
      title: 'Welcome to New Semester',
      content: 'Welcome back students! The new semester has begun. Please check your course schedules.',
      targetAudience: JSON.stringify(['STUDENT']),
      createdBy: admin.id,
      priority: 'MEDIUM',
    },
  })

  await prisma.announcement.create({
    data: {
      title: 'Midterm Exam Schedule',
      content: 'Midterm examinations will be held from March 1-15. Detailed schedule will be shared soon.',
      targetAudience: JSON.stringify(['STUDENT', 'TEACHER']),
      createdBy: admin.id,
      priority: 'HIGH',
    },
  })

  console.log('Seeding finished.')
  console.log('Created users:')
  console.log('- Admin: admin@university.edu (password: password123)')
  console.log('- Teacher 1: john.smith@university.edu (password: password123)')
  console.log('- Teacher 2: jane.johnson@university.edu (password: password123)')
  console.log('- Student 1: alice.wilson@student.university.edu (password: password123)')
  console.log('- Student 2: bob.brown@student.university.edu (password: password123)')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
