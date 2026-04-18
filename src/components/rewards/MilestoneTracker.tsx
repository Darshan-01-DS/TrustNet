'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'

const milestones = [
  { label: '5 Referrals', reward: '+50 points', target: 5, reached: true },
  { label: '15 Referrals', reward: 'Silver Badge', target: 15, reached: true },
  { label: '30 Referrals', reward: 'Gold Badge + ₹500', target: 30, reached: false },
]

export default function MilestoneTracker() {
  const currentReferrals = 29

  return (
    <Card padding="lg">
      <h3 className="font-headline font-bold text-on-surface text-lg mb-4">Milestone Progress</h3>

      <div className="flex flex-col gap-6">
        {milestones.map((m, idx) => {
          const progress = Math.min((currentReferrals / m.target) * 100, 100)
          return (
            <div key={idx} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`material-symbols-outlined ${m.reached ? 'fill text-tertiary-container' : 'text-on-surface-variant'}`} style={{ fontSize: '20px' }}>
                    {m.reached ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                  <span className={`text-sm font-medium ${m.reached ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                    {m.label}
                  </span>
                </div>
                <span className="text-xs font-mono text-primary font-semibold">{m.reward}</span>
              </div>
              <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, delay: idx * 0.2, ease: 'easeOut' }}
                />
              </div>
              <span className="text-xs text-on-surface-variant font-mono">
                {Math.min(currentReferrals, m.target)}/{m.target}
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
