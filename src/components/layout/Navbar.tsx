'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Avatar from '@/components/ui/Avatar'

const navLinks = [
  { href: '/feed', label: 'Feed' },
  { href: '/network', label: 'Network' },
  { href: '/opportunities', label: 'Business' },
  { href: '/services', label: 'Services' },
  { href: '/events', label: 'Events' },
  { href: '/companies/1', label: 'Companies' },
  { href: '/advertise', label: 'Advertise' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav
      className="sticky top-0 z-50 h-16 bg-surface-container-lowest/80 backdrop-blur-xl flex items-center justify-between px-6"
      style={{ boxShadow: '0 1px 0 rgba(196,197,213,0.15)' }}
    >
      {/* Left: Logo */}
      <Link href="/feed" className="flex items-center gap-2 flex-shrink-0">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '20px' }}>
            shield
          </span>
        </div>
        <span className="font-headline text-xl font-bold text-on-background">
          TrustNet
        </span>
      </Link>

      {/* Center: Nav Links */}
      <div className="hidden lg:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = pathname?.startsWith(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 text-sm rounded-lg transition-all duration-150 ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-error text-on-primary text-[10px] font-mono font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>
        {/* Avatar */}
        <Avatar
          name="Arjun Sharma"
          size="sm"
          showBadge={true}
        />
      </div>
    </nav>
  )
}
