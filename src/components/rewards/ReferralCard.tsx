'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import { useReferral } from '@/hooks/useReferral'

export default function ReferralCard() {
  const { referralCode, referralCount, copied, copyLink } = useReferral()

  return (
    <Card padding="lg">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined fill text-primary" style={{ fontSize: '24px' }}>share</span>
        <h3 className="font-headline font-bold text-on-surface text-lg">Refer & Earn</h3>
      </div>
      <p className="text-sm text-on-surface-variant mb-4">
        Invite professionals to TrustNet. Both of you earn trust score boosts and reward points.
      </p>

      <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-3 mb-4">
        <span className="font-mono text-sm font-semibold text-primary flex-1 truncate">{referralCode}</span>
        <button onClick={copyLink} className="btn-primary text-xs px-4 py-2">
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
      </div>

      <div className="flex items-center gap-6">
        <div>
          <span className="font-mono text-2xl font-bold text-primary">{referralCount}</span>
          <span className="text-sm text-on-surface-variant ml-2">referrals</span>
        </div>
        <div>
          <span className="font-mono text-2xl font-bold text-tertiary-container">+145</span>
          <span className="text-sm text-on-surface-variant ml-2">points earned</span>
        </div>
      </div>
    </Card>
  )
}
