'use client'

import React from 'react'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import TrustScoreGauge from '@/components/trust/TrustScoreGauge'

interface ProfileHeaderProps {
  user: {
    name: string
    username: string
    role: string
    company: string
    city: string
    trustScore: number
    verified: boolean
    bio?: string
    connections: number
    endorsements: number
  }
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="relative">
      {/* Cover Banner */}
      <div className="h-[200px] rounded-xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #00288e 0%, #712ae2 100%)' }}
      />
      
      {/* Profile Info */}
      <div className="relative px-6 pb-6">
        {/* Avatar */}
        <div className="flex items-end justify-between -mt-12">
          <Avatar name={user.name} size="xl" showBadge={user.verified} className="ring-4 ring-surface-container-lowest" />
          <TrustScoreGauge score={user.trustScore} size="md" className="-mt-4" />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="font-headline text-2xl font-bold text-on-surface">{user.name}</h1>
            {user.verified && (
              <Badge variant="verified">Verified</Badge>
            )}
          </div>
          <p className="text-on-surface-variant text-sm">
            {user.role} at {user.company} · {user.city}
          </p>
          {user.bio && (
            <p className="text-on-surface text-sm leading-relaxed mt-2 max-w-xl">{user.bio}</p>
          )}

          {/* Stats */}
          <div className="flex items-center gap-6 mt-3">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-lg font-bold text-primary">{user.connections}</span>
              <span className="text-sm text-on-surface-variant">connections</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-lg font-bold text-primary">{user.endorsements}</span>
              <span className="text-sm text-on-surface-variant">endorsements</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-4">
            <button className="btn-primary text-sm">Connect</button>
            <button className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-5 py-2.5 text-sm relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover">
              <span className="ghost-border rounded-[10px]" />
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
