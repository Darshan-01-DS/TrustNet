'use client'

import React from 'react'

interface BadgeProps {
  variant?: 'role' | 'status' | 'verified' | 'category'
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<string, string> = {
  role: 'bg-primary-fixed text-on-primary-fixed-variant text-xs font-mono font-medium px-3 py-1 rounded-full',
  status: 'bg-surface-container-high text-on-surface-variant text-xs font-mono font-medium px-3 py-1 rounded-full uppercase tracking-widest',
  verified: 'bg-tertiary-container text-on-tertiary text-xs font-mono font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5',
  category: 'bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-medium px-3 py-1.5 rounded-full',
}

export default function Badge({ variant = 'role', children, className = '' }: BadgeProps) {
  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {variant === 'verified' && (
        <span className="material-symbols-outlined fill" style={{ fontSize: '14px' }}>
          verified
        </span>
      )}
      {children}
    </span>
  )
}
