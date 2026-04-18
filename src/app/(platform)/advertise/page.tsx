'use client'

import React from 'react'
import { motion } from 'framer-motion'
import CouponOfferCard from '@/components/advertise/CouponOfferCard'
import CampaignWizard from '@/components/advertise/CampaignWizard'
import CampaignAnalytics from '@/components/advertise/CampaignAnalytics'

export default function AdvertisePage() {
  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-6 flex flex-col gap-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface">Advertise</h1>

      <CouponOfferCard />
      <CampaignWizard />
      <CampaignAnalytics />
    </motion.div>
  )
}
