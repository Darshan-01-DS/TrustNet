'use client'

import React from 'react'

interface CardProps {
  children: React.ReactNode
  interactive?: boolean
  padding?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

const paddingMap = { sm: 'p-4', md: 'p-6', lg: 'p-8' }

export default function Card({
  children,
  interactive = false,
  padding = 'md',
  className = '',
  onClick,
}: CardProps) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-xl shadow-ambient relative overflow-hidden ${
        paddingMap[padding]
      } ${interactive ? 'card-interactive' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Ghost Border Overlay */}
      <div className="ghost-border" />
      {children}
    </div>
  )
}
