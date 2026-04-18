'use client'

import React from 'react'

export default function SecurityNote() {
  return (
    <div className="mt-4 flex items-center gap-3 p-4 bg-surface-container-high rounded-lg border-l-2 border-primary">
      <span className="material-symbols-outlined text-primary flex-shrink-0">lock</span>
      <p className="text-sm text-on-surface font-medium">
        Biometric data encrypted.{' '}
        <span className="text-on-surface-variant font-normal">
          Processed locally, never stored.
        </span>
      </p>
    </div>
  )
}
