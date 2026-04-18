'use client'

import React from 'react'

interface MatchScoreChipProps {
  score: number
}

export default function MatchScoreChip({ score }: MatchScoreChipProps) {
  const color = score >= 80 ? 'text-tertiary-container bg-tertiary-fixed' : score >= 60 ? 'text-on-surface-variant bg-surface-container-high' : 'text-on-surface-variant bg-surface-container-low'

  return (
    <span className={`${color} text-xs font-mono font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1`}>
      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>target</span>
      {score}% match
    </span>
  )
}
