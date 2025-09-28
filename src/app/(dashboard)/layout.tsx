import { ReactNode } from 'react'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardRootLayout({ children }: DashboardLayoutProps) {
  return children
}
