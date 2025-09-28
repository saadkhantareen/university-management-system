import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import bcrypt from 'bcryptjs'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function calculateGPA(grades: { gradePoints: number; creditHours: number }[]): number {
  if (grades.length === 0) return 0
  
  const totalPoints = grades.reduce((sum, grade) => sum + (grade.gradePoints * grade.creditHours), 0)
  const totalCredits = grades.reduce((sum, grade) => sum + grade.creditHours, 0)
  
  return totalCredits > 0 ? totalPoints / totalCredits : 0
}

export function getGradeFromPoints(points: number): string {
  if (points >= 3.7) return 'A'
  if (points >= 3.3) return 'A-'
  if (points >= 3.0) return 'B+'
  if (points >= 2.7) return 'B'
  if (points >= 2.3) return 'B-'
  if (points >= 2.0) return 'C+'
  if (points >= 1.7) return 'C'
  if (points >= 1.3) return 'C-'
  if (points >= 1.0) return 'D'
  return 'F'
}

export function calculateAttendancePercentage(
  present: number,
  total: number
): number {
  if (total === 0) return 0
  return Math.round((present / total) * 100)
}

export function generateStudentId(): string {
  const year = new Date().getFullYear()
  const randomNumber = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `${year}${randomNumber}`
}

export function generateEmployeeId(): string {
  const randomNumber = Math.floor(Math.random() * 100000).toString().padStart(5, '0')
  return `EMP${randomNumber}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}
