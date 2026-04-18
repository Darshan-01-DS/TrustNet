'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import EscrowNotice from '@/components/trust/EscrowNotice'
import { formatINR } from '@/lib/utils'
import Link from 'next/link'

interface EventCardProps {
  event: {
    id: string
    title: string
    category: string
    date: string
    location: string
    organizer: string
    organizerVerified: boolean
    price: number
    attendees: number
    maxAttendees: number
    escrow: boolean
  }
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`}>
      <Card interactive padding="sm" className="flex flex-col gap-3">
        {/* Banner placeholder */}
        <div className="h-32 rounded-lg overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #00288e 0%, #1e40af 50%, #712ae2 100%)' }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary/30" style={{ fontSize: '48px' }}>event</span>
          </div>
        </div>
        
        {/* Category + Verified */}
        <div className="flex items-center gap-2">
          <Badge variant="category">{event.category}</Badge>
          <Badge variant="verified">Trust Verified</Badge>
        </div>

        {/* Title */}
        <h3 className="font-headline font-bold text-on-surface text-base leading-tight">{event.title}</h3>

        {/* Organizer */}
        <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
          <span>by {event.organizer}</span>
          {event.organizerVerified && (
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '14px' }}>verified</span>
          )}
        </div>

        {/* Date + Price */}
        <div className="flex items-center justify-between">
          <span className="bg-surface-container-high text-on-surface-variant text-xs font-mono px-2.5 py-1 rounded-full">
            {event.date}
          </span>
          <span className="font-mono text-sm font-bold text-primary">
            {event.price === 0 ? 'Free' : formatINR(event.price)}
          </span>
        </div>

        {/* Escrow */}
        {event.escrow && event.price > 0 && (
          <div className="mt-1">
            <EscrowNotice />
          </div>
        )}

        {/* Register */}
        <button className="btn-primary w-full text-sm mt-1">Register</button>
      </Card>
    </Link>
  )
}
