'use client'

import React from 'react'
import AdminSidebar from '@/components/layout/AdminSidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AdminSidebar />
      <div className="flex-1 ml-[240px] overflow-y-auto">
        {children}
      </div>
    </div>
  )
}
