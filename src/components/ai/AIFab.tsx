'use client'

import React from 'react'
import { useUIStore } from '@/store/uiStore'

export default function AIFab() {
  const { toggleAIPanel } = useUIStore()

  return (
    <button
      onClick={toggleAIPanel}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full btn-primary flex items-center justify-center
        hover:scale-110 hover:shadow-hover transition-all duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '24px' }}>
        auto_awesome
      </span>
    </button>
  )
}
