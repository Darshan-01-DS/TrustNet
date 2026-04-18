'use client'

import React from 'react'
import Sidebar from '@/components/layout/Sidebar'
import Navbar from '@/components/layout/Navbar'
import MobileNav from '@/components/layout/MobileNav'
import AIFab from '@/components/ai/AIFab'
import AIAssistantPanel from '@/components/ai/AIAssistantPanel'

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-[240px]">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Nav */}
      <MobileNav />

      {/* AI */}
      <AIFab />
      <AIAssistantPanel />
    </div>
  )
}
