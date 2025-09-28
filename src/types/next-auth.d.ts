import NextAuth from 'next-auth'
import { Role } from '@prisma/client'

declare module 'next-auth' {
  interface User {
    role: Role
    firstName: string
    lastName: string
    profilePicture?: string | null
    student?: any
    teacher?: any
  }

  interface Session {
    user: {
      id: string
      email: string
      role: Role
      firstName: string
      lastName: string
      profilePicture?: string | null
      student?: any
      teacher?: any
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: Role
    firstName: string
    lastName: string
    profilePicture?: string | null
    student?: any
    teacher?: any
  }
}
