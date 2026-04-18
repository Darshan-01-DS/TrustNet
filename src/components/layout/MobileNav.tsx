'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/feed', icon: 'home', label: 'Feed' },
  { href: '/network', icon: 'group', label: 'Network' },
  { href: '/opportunities', icon: 'work', label: 'Business' },
  { href: '/events', icon: 'event', label: 'Events' },
  { href: '/rewards', icon: 'emoji_events', label: 'More' },
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl"
      style={{ boxShadow: '0 -1px 0 rgba(196,197,213,0.15)' }}
    >
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const isActive = pathname?.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`} style={{ fontSize: '24px' }}>
                {item.icon}
              </span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
