'use client'

import React from 'react'

interface RoleBadgeProps {
  role: string
}

const roleColors: Record<string, string> = {
  'FinTech': 'bg-primary-fixed text-on-primary-fixed-variant',
  'HealthTech': 'bg-tertiary-fixed text-tertiary',
  'EdTech': 'bg-secondary-fixed text-on-secondary-fixed-variant',
  'SaaS': 'bg-surface-container-high text-on-surface-variant',
  'E-commerce': 'bg-error-container text-on-error-container',
  'AI/ML': 'bg-primary-fixed-dim text-primary',
}

export default function RoleBadge({ role }: RoleBadgeProps) {
  const industry = Object.keys(roleColors).find((key) => role.includes(key))
  const colors = industry ? roleColors[industry] : 'bg-surface-container-high text-on-surface-variant'

  return (
    <span className={`${colors} text-xs font-mono font-medium px-3 py-1 rounded-full`}>
      {role}
    </span>
  )
}
