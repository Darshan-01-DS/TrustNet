'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'

const rewardTiers = [
  { name: 'Bronze', requirement: '5 referrals', reward: '+50 trust points', users: 1240 },
  { name: 'Silver', requirement: '15 referrals', reward: 'Silver Badge', users: 456 },
  { name: 'Gold', requirement: '30 referrals', reward: 'Gold Badge + ₹500', users: 128 },
  { name: 'Platinum', requirement: '50 referrals', reward: 'Platinum Badge + ₹2,000', users: 34 },
]

export default function RewardsManagementPage() {
  return (
    <motion.div
      className="p-8 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface">Rewards Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="lg">
          <h3 className="font-headline font-bold text-on-surface mb-1">Total Points Distributed</h3>
          <span className="font-mono text-3xl font-bold text-primary">2,45,890</span>
          <span className="text-xs text-on-surface-variant block mt-1">+12,340 this month</span>
        </Card>
        <Card padding="lg">
          <h3 className="font-headline font-bold text-on-surface mb-1">Active Referral Campaigns</h3>
          <span className="font-mono text-3xl font-bold text-secondary">4</span>
          <span className="text-xs text-on-surface-variant block mt-1">₹1,23,500 in rewards pool</span>
        </Card>
      </div>

      <h2 className="font-headline font-bold text-on-surface text-lg">Reward Tiers</h2>
      <div className="flex flex-col gap-3">
        {rewardTiers.map((tier) => (
          <Card key={tier.name} padding="md">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-headline font-bold text-on-surface text-sm">{tier.name}</span>
                <span className="text-xs text-on-surface-variant block">{tier.requirement}</span>
              </div>
              <span className="font-mono text-sm font-semibold text-primary">{tier.reward}</span>
              <span className="text-xs text-on-surface-variant font-mono">{tier.users} users</span>
              <button className="text-xs text-primary font-semibold hover:underline">Edit</button>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}
