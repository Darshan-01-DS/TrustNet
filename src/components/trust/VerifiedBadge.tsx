'use client'

import React from 'react'

interface VerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 16, md: 20, lg: 28 }

export default function VerifiedBadge({ size = 'md', className = '' }: VerifiedBadgeProps) {
  const px = sizeMap[size]
  return (
    <div
      className={`verified-pulse inline-flex items-center justify-center rounded-full bg-tertiary-container ${className}`}
      style={{ width: px, height: px }}
    >
      <span
        className="material-symbols-outlined fill text-on-tertiary"
        style={{ fontSize: `${px * 0.65}px` }}
      >
        verified
      </span>
    </div>
  )
}
