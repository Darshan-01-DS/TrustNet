'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import EventDetailHeader from '@/components/events/EventDetailHeader'
import EscrowNotice from '@/components/trust/EscrowNotice'
import TrustScoreGauge from '@/components/trust/TrustScoreGauge'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import { events } from '@/lib/mockData'
import { formatINR } from '@/lib/utils'

export default function EventDetailPage() {
  const params = useParams()
  const event = events.find((e) => e.id === params.id) || events[0]

  return (
    <motion.div
      className="max-w-6xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <EventDetailHeader event={event} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Main Info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card padding="lg">
            <h2 className="font-headline font-bold text-on-surface text-lg mb-3">About This Event</h2>
            <p className="text-on-surface-variant text-sm leading-relaxed">{event.description}</p>
          </Card>

          <Card padding="lg">
            <h2 className="font-headline font-bold text-on-surface text-lg mb-3">What You&apos;ll Learn</h2>
            <div className="flex flex-col gap-3">
              {['Industry insights from verified professionals', 'Hands-on workshops and live demos', 'Networking with trust-scored peers', 'Access to exclusive opportunities'].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-container mt-0.5">check_circle</span>
                  <span className="text-sm text-on-surface-variant">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Registration Sidebar */}
        <div className="flex flex-col gap-4">
          <Card padding="lg">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Price</span>
                <span className="font-mono text-2xl font-bold text-primary">
                  {event.price === 0 ? 'Free' : formatINR(event.price)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Attendees</span>
                <span className="font-mono text-sm font-semibold text-on-surface">
                  {event.attendees}/{event.maxAttendees}
                </span>
              </div>
              {/* Progress */}
              <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-300"
                  style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                />
              </div>

              {event.escrow && event.price > 0 && <EscrowNotice />}

              <button className="btn-primary w-full">Register Now</button>
            </div>
          </Card>

          {/* Organizer */}
          <Card padding="md">
            <h3 className="text-sm font-semibold text-on-surface uppercase tracking-wide mb-3">Organizer</h3>
            <div className="flex items-center gap-3 mb-3">
              <Avatar name={event.organizer} size="md" showBadge={event.organizerVerified} />
              <div>
                <span className="font-headline font-bold text-on-surface text-sm">{event.organizer}</span>
                {event.organizerVerified && (
                  <Badge variant="verified" className="ml-2">Verified</Badge>
                )}
              </div>
            </div>
            <TrustScoreGauge score={event.organizerTrustScore} size="sm" />
            <div className="mt-3">
              <Badge variant="status">Direct Organizer Contact Only</Badge>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}
