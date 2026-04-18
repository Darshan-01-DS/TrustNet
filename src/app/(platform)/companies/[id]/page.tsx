'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import TrustScoreGauge from '@/components/trust/TrustScoreGauge'
import { companies, opportunities } from '@/lib/mockData'
import OpportunityCard from '@/components/opportunities/OpportunityCard'

export default function CompanyPage() {
  const params = useParams()
  const company = companies.find((c) => c.id === params.id) || companies[0]
  const companyOpps = opportunities.filter((o) => o.company === company.name)

  return (
    <motion.div
      className="max-w-4xl mx-auto px-6 py-6 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Company Header */}
      <Card padding="lg">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined fill text-primary" style={{ fontSize: '32px' }}>business</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="font-headline text-2xl font-bold text-on-surface">{company.name}</h1>
              {company.verified && <Badge variant="verified">Verified</Badge>}
            </div>
            <p className="text-on-surface-variant text-sm mt-1">{company.industry} · {company.city} · {company.employees} employees</p>
            <p className="text-on-surface text-sm mt-3 leading-relaxed">{company.description}</p>
          </div>
          <TrustScoreGauge score={company.trustScore} size="sm" />
        </div>
      </Card>

      {/* Open Opportunities */}
      {companyOpps.length > 0 && (
        <div>
          <h2 className="font-headline font-bold text-on-surface text-lg mb-4">Open Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companyOpps.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
