'use client'

import React from 'react'
import Badge from '@/components/ui/Badge'

interface EventDetailHeaderProps {
  event: {
    title: string
    category: string
    date: string
    location: string
    description: string
  }
}

export default function EventDetailHeader({ event }: EventDetailHeaderProps) {
  return (
    <div className="relative">
      {/* Full Banner */}
      <div className="h-[280px] rounded-xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #00288e 0%, #1e40af 50%, #712ae2 100%)' }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary/20" style={{ fontSize: '96px' }}>event</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="category">{event.category}</Badge>
          <Badge variant="verified">Trust Verified</Badge>
        </div>
        <h1 className="font-headline text-3xl font-bold text-on-surface">{event.title}</h1>
        <div className="flex items-center gap-4 text-sm text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>calendar_today</span>
            {event.date}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span>
            {event.location}
          </span>
        </div>
        <p className="text-on-surface text-sm leading-relaxed max-w-2xl">{event.description}</p>
      </div>
    </div>
  )
}
