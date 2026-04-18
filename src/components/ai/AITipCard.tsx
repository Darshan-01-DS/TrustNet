'use client'

import React from 'react'

interface AITipCardProps {
  tip: string
  ctaText?: string
  onCta?: () => void
  onDismiss?: () => void
}

export default function AITipCard({ tip, ctaText = 'Learn more', onCta, onDismiss }: AITipCardProps) {
  return (
    <div className="bg-secondary-fixed rounded-xl p-4 relative border-l-2 border-secondary">
      {/* Dismiss */}
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>close</span>
        </button>
      )}
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="material-symbols-outlined fill text-secondary" style={{ fontSize: '20px' }}>
          auto_awesome
        </span>
        <span className="text-secondary font-headline font-bold text-sm">TrustNet AI</span>
      </div>
      {/* Content */}
      <p className="text-sm text-on-surface leading-relaxed pr-6">{tip}</p>
      {/* CTA */}
      {onCta && (
        <button
          onClick={onCta}
          className="mt-3 text-secondary font-medium text-sm hover:underline transition-all"
        >
          {ctaText} →
        </button>
      )}
    </div>
  )
}
