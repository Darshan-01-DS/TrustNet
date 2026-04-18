'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'

const navItems = [
  { href: '/feed', icon: 'home', label: 'Feed' },
  { href: '/network', icon: 'group', label: 'Network' },
  { href: '/opportunities', icon: 'work', label: 'Opportunities' },
  { href: '/jobs', icon: 'business_center', label: 'Jobs' },
  { href: '/services', icon: 'storefront', label: 'Services' },
  { href: '/events', icon: 'event', label: 'Events' },
  { href: '/advertise', icon: 'campaign', label: 'Advertise' },
  { href: '/rewards', icon: 'emoji_events', label: 'Rewards' },
  { href: '/verify', icon: 'verified_user', label: 'Verify' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-surface-container-low flex flex-col z-40 overflow-y-auto">
      {/* Mini User Card */}
      <div className="p-4 pb-6 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <Avatar name="Arjun Sharma" size="md" showBadge={true} />
          <div className="flex flex-col min-w-0">
            <span className="font-headline font-bold text-on-surface text-sm truncate">
              Arjun Sharma
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge variant="role">FinTech</Badge>
              <span className="font-mono text-xs font-semibold text-primary">87</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive
                  ? 'bg-surface-container-highest text-primary font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}
                style={{ fontSize: '22px' }}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom: Settings */}
      <div className="p-3 mt-auto">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>
            settings
          </span>
          Settings
        </Link>
      </div>
    </aside>
  )
}
