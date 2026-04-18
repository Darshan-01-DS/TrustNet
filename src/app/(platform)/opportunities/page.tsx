'use client'

import React from 'react'
import { motion } from 'framer-motion'
import FilterPanel from '@/components/opportunities/FilterPanel'
import OpportunityCard from '@/components/opportunities/OpportunityCard'
import { opportunities } from '@/lib/mockData'

export default function OpportunitiesPage() {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface mb-6">Opportunities</h1>

      <div className="flex gap-6">
        {/* Filter Panel */}
        <div className="hidden lg:block w-[260px] flex-shrink-0">
          <FilterPanel />
        </div>

        {/* Opportunities Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          {opportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
