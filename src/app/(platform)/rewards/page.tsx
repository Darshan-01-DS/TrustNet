'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ReferralCard from '@/components/rewards/ReferralCard'
import MilestoneTracker from '@/components/rewards/MilestoneTracker'
import Leaderboard from '@/components/rewards/Leaderboard'

export default function RewardsPage() {
  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-6 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface">Rewards</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReferralCard />
        <MilestoneTracker />
      </div>

      <Leaderboard />
    </motion.div>
  )
}
