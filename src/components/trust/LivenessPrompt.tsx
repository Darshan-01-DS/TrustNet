'use client'

import React from 'react'

interface LivenessPromptProps {
  icon: string
  label: string
  instruction: string
}

export default function LivenessPrompt({ icon, label, instruction }: LivenessPromptProps) {
  return (
    <div className="mt-2 bg-surface-container-low rounded-lg p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm flex-shrink-0">
        <span className="material-symbols-outlined fill">{icon}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-on-surface-variant font-medium uppercase tracking-wider mb-1">
          {label}
        </span>
        <span className="text-lg font-headline font-bold text-on-surface">
          {instruction}
        </span>
      </div>
    </div>
  )
}
