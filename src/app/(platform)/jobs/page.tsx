'use client'

import React from 'react'
import { motion } from 'framer-motion'
import OpportunityCard from '@/components/opportunities/OpportunityCard'
import { opportunities } from '@/lib/mockData'

const jobOpportunities = opportunities.filter((o) => o.type === 'Job')

export default function JobsPage() {
  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface mb-2">Jobs</h1>
      <p className="text-on-surface-variant text-sm mb-6">Trust-verified job opportunities from verified companies.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobOpportunities.map((opp) => (
          <OpportunityCard key={opp.id} opportunity={opp} />
        ))}
      </div>
    </motion.div>
  )
}
