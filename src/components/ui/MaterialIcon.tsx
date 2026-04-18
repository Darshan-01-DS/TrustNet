'use client'

import React from 'react'

interface MaterialIconProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  fill?: boolean
  color?: string
  className?: string
}

const sizeMap = { sm: 20, md: 24, lg: 32 }

export default function MaterialIcon({
  name,
  size = 'md',
  fill = false,
  color = '',
  className = '',
}: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${fill ? 'fill' : ''} ${color} ${className}`}
      style={{ fontSize: `${sizeMap[size]}px` }}
    >
      {name}
    </span>
  )
}
