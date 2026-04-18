'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import ProfileHeader from '@/components/profile/ProfileHeader'
import ProfileTabs from '@/components/profile/ProfileTabs'
import Card from '@/components/ui/Card'
import { users } from '@/lib/mockData'

export default function ProfilePage() {
  const params = useParams()
  const user = users.find((u) => u.username === params.username) || users[0]

  return (
    <motion.div
      className="max-w-4xl mx-auto px-6 py-6 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Card padding="sm" className="overflow-visible">
        <ProfileHeader user={user} />
      </Card>

      {/* Verification Badges */}
      <div className="flex items-center gap-2 flex-wrap">
        {['Face Verified', 'Email Verified', 'LinkedIn Connected', 'Phone Verified'].map((badge) => (
          <span key={badge} className="bg-tertiary-fixed text-tertiary text-xs font-medium px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined fill" style={{ fontSize: '14px' }}>verified</span>
            {badge}
          </span>
        ))}
      </div>

      <ProfileTabs />
    </motion.div>
  )
}
