import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Studio Login',
  description: 'Login & Register UI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen flex items-center justify-center p-6">
        {children}
      </body>
    </html>
  )
}
