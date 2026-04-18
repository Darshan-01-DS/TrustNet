'use client'

import React from 'react'

export default function EscrowNotice() {
  return (
    <div className="bg-surface-container-high rounded-lg p-4 flex items-center gap-3 border-l-2 border-tertiary-container">
      <span className="material-symbols-outlined text-tertiary-container flex-shrink-0">lock</span>
      <p className="text-sm text-on-surface">
        <span className="font-medium">Payment held securely.</span>{' '}
        <span className="text-on-surface-variant">Released only after event completion.</span>
      </p>
    </div>
  )
}
