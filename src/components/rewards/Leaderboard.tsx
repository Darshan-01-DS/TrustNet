'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import { leaderboard } from '@/lib/mockData'

const medalColors: Record<number, string> = {
  1: 'text-yellow-500',
  2: 'text-gray-400',
  3: 'text-amber-700',
}

export default function Leaderboard() {
  return (
    <Card padding="lg">
      <h3 className="font-headline font-bold text-on-surface text-lg mb-4">Referral Leaderboard</h3>

      <div className="flex flex-col gap-1">
        {leaderboard.map((entry) => {
          const isMe = entry.name === 'Arjun Sharma'
          return (
            <div
              key={entry.rank}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-150 ${
                isMe
                  ? 'bg-primary-fixed'
                  : 'hover:bg-surface-container-low'
              }`}
            >
              {/* Rank */}
              <span className={`font-mono text-lg font-bold w-8 text-center ${
                medalColors[entry.rank] || 'text-on-surface-variant'
              }`}>
                {entry.rank <= 3 ? (
                  <span className="material-symbols-outlined fill" style={{ fontSize: '24px' }}>
                    emoji_events
                  </span>
                ) : (
                  entry.rank
                )}
              </span>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <span className={`text-sm font-medium ${isMe ? 'text-primary font-semibold' : 'text-on-surface'}`}>
                  {entry.name} {isMe && <span className="text-xs text-primary">(You)</span>}
                </span>
                <span className="text-xs text-on-surface-variant block">{entry.city}</span>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-center">
                  <span className="font-mono text-sm font-bold text-primary">{entry.trustScore}</span>
                  <span className="text-[10px] text-on-surface-variant block">Trust</span>
                </div>
                <div className="text-center">
                  <span className="font-mono text-sm font-bold text-tertiary-container">{entry.referrals}</span>
                  <span className="text-[10px] text-on-surface-variant block">Refs</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
