'use client'

import React from 'react'

interface VerificationProgressProps {
  progress: number
  statusText: string
  livenessPrompt?: {
    icon: string
    label: string
    instruction: string
  }
}

export default function VerificationProgress({
  progress,
  statusText,
  livenessPrompt,
}: VerificationProgressProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 shadow-ambient flex flex-col gap-4 relative overflow-hidden group">
      {/* Ghost Border */}
      <div className="absolute inset-0 border border-outline-variant opacity-15 rounded-xl pointer-events-none" />
      
      <div className="flex justify-between items-end mb-1">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">
            Status
          </span>
          <span className="text-base text-on-surface font-medium">
            {statusText}
          </span>
        </div>
        <span className="font-mono text-2xl font-bold text-primary">
          {progress}%
        </span>
      </div>

      {/* Progress Bar Track */}
      <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
        {/* Progress Fill (Gradient) */}
        <div
          className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full relative transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/30 rounded-r-full" />
        </div>
      </div>

      {/* Liveness Prompt */}
      {livenessPrompt && (
        <div className="mt-2 bg-surface-container-low rounded-lg p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm flex-shrink-0">
            <span className="material-symbols-outlined fill">
              {livenessPrompt.icon}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-on-surface-variant font-medium uppercase tracking-wider mb-1">
              {livenessPrompt.label}
            </span>
            <span className="text-lg font-headline font-bold text-on-surface">
              {livenessPrompt.instruction}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
