'use client'

import React from 'react'
import { motion } from 'framer-motion'
import PostComposer from '@/components/feed/PostComposer'
import PostCard from '@/components/feed/PostCard'
import AITipCard from '@/components/ai/AITipCard'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import TrustScoreGauge from '@/components/trust/TrustScoreGauge'
import { posts, users, events } from '@/lib/mockData'

const suggestedPeople = users.slice(1, 4)
const upcomingEvents = events.slice(0, 2)

export default function FeedPage() {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex gap-6">
        {/* Center Feed */}
        <div className="flex-1 max-w-2xl flex flex-col gap-4">
          <PostComposer />
          <AITipCard
            tip="Your profile is 87% complete. Adding your LinkedIn URL and 2 more professional endorsements could boost your trust score to 92+."
            ctaText="Boost trust score"
            onDismiss={() => {}}
          />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Right Panel */}
        <div className="hidden xl:flex flex-col gap-4 w-[320px] flex-shrink-0">
          {/* People You May Know */}
          <Card padding="md">
            <h3 className="font-headline font-bold text-on-surface text-sm mb-4">People You May Know</h3>
            <div className="flex flex-col gap-4">
              {suggestedPeople.map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <Avatar name={user.name} size="sm" showBadge={user.verified} />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-on-surface block truncate">{user.name}</span>
                    <span className="text-xs text-on-surface-variant">{user.role}</span>
                  </div>
                  <button className="text-xs text-primary font-semibold hover:underline">Connect</button>
                </div>
              ))}
            </div>
          </Card>

          {/* Trending Opportunities */}
          <Card padding="md">
            <h3 className="font-headline font-bold text-on-surface text-sm mb-4">Trending Opportunities</h3>
            <div className="flex flex-col gap-3">
              {['Senior Dev at CRED', 'AI Consultant at Infosys', 'Co-Founder — HealthTech'].map((opp) => (
                <div key={opp} className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>trending_up</span>
                  <span className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors">{opp}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Events */}
          <Card padding="md">
            <h3 className="font-headline font-bold text-on-surface text-sm mb-4">Upcoming Events</h3>
            <div className="flex flex-col gap-3">
              {upcomingEvents.map((ev) => (
                <div key={ev.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>event</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-on-surface block truncate">{ev.title}</span>
                    <span className="text-xs text-on-surface-variant">{ev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Trust Score Widget */}
          <Card padding="md" className="flex flex-col items-center gap-3">
            <TrustScoreGauge score={87} size="md" />
            <div className="flex items-center gap-4 text-center">
              <div>
                <span className="font-mono text-sm font-bold text-primary">342</span>
                <span className="text-[10px] text-on-surface-variant block">Connections</span>
              </div>
              <div>
                <span className="font-mono text-sm font-bold text-tertiary-container">56</span>
                <span className="text-[10px] text-on-surface-variant block">Endorsements</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}
