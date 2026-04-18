'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const adminItems = [
  { href: '/admin', icon: 'dashboard', label: 'Dashboard' },
  { href: '/admin/verification-queue', icon: 'verified_user', label: 'Verification Queue' },
  { href: '/admin/fraud-reports', icon: 'report', label: 'Fraud Reports' },
  { href: '/admin/rewards-management', icon: 'emoji_events', label: 'Rewards' },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-inverse-surface flex flex-col z-40 overflow-y-auto">
      <div className="p-4 pb-6">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '20px' }}>
              admin_panel_settings
            </span>
          </div>
          <span className="font-headline text-lg font-bold text-inverse-on-surface">
            Admin
          </span>
        </Link>
      </div>
      <nav className="flex-1 px-3 flex flex-col gap-1">
        {adminItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-inverse-on-surface/70 hover:text-inverse-on-surface hover:bg-white/10'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
