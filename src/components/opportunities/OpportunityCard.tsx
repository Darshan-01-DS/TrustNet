'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import MatchScoreChip from './MatchScoreChip'

interface OpportunityCardProps {
  opportunity: {
    id: string
    title: string
    company: string
    companyVerified: boolean
    type: string
    location: string
    budget: string
    description: string
    tags: string[]
    matchScore: number
    featured: boolean
  }
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  return (
    <Card
      interactive
      padding="md"
      className={`${opportunity.featured ? 'ring-1 ring-primary/20' : ''}`}
    >
      {/* Type badge */}
      <div className="flex items-center justify-between mb-3">
        <Badge variant="status">{opportunity.type}</Badge>
        <MatchScoreChip score={opportunity.matchScore} />
      </div>

      {/* Company */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>business</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-on-surface">{opportunity.company}</span>
          {opportunity.companyVerified && (
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '16px' }}>verified</span>
          )}
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="font-headline font-bold text-on-surface text-base mb-1">{opportunity.title}</h3>
      <p className="text-on-surface-variant text-sm leading-relaxed mb-3 line-clamp-2">{opportunity.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {opportunity.tags.map((tag) => (
          <span key={tag} className="bg-surface-container-low text-on-surface-variant text-xs px-2.5 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '18px' }}>location_on</span>
          <span className="text-xs text-on-surface-variant">{opportunity.location}</span>
        </div>
        <span className="font-mono text-sm font-semibold text-primary">{opportunity.budget}</span>
      </div>

      {/* CTA */}
      <button className="btn-primary w-full mt-4 text-sm">Express Interest</button>
    </Card>
  )
}
