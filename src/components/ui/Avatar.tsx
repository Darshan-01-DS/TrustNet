'use client'

import React from 'react'
import VerifiedBadge from '@/components/trust/VerifiedBadge'

interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  name?: string
  showBadge?: boolean
  className?: string
}

const sizeMap = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
}

const textSizeMap = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-lg',
  xl: 'text-2xl',
}

const badgeSizeMap: Record<string, 'sm' | 'md' | 'lg'> = {
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function Avatar({
  src,
  alt = '',
  size = 'md',
  name = '',
  showBadge = true,
  className = '',
}: AvatarProps) {
  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt || name}
          className={`${sizeMap[size]} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`${sizeMap[size]} rounded-full bg-primary-fixed-dim flex items-center justify-center ${textSizeMap[size]} font-headline font-bold text-primary`}
        >
          {name ? getInitials(name) : '?'}
        </div>
      )}
      {showBadge && (
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
          <VerifiedBadge size={badgeSizeMap[size]} />
        </div>
      )}
    </div>
  )
}
