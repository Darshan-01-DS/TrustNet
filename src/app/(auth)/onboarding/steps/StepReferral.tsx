'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'

interface StepReferralProps {
  onBack: () => void
}

export default function StepReferral({ onBack }: StepReferralProps) {
  const [code, setCode] = useState('')

  return (
    <div className="max-w-md mx-auto flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-3xl font-bold text-on-background mb-2">Almost there! 🎉</h1>
        <p className="text-on-surface-variant text-base">Have a referral code? Enter it below for bonus trust points.</p>
      </header>

      <Card padding="lg">
        <Input
          label="Referral Code (Optional)"
          placeholder="e.g. TRUSTNET-PRIYA-2026"
          icon="redeem"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {code && (
          <div className="mt-3 flex items-center gap-2 text-sm text-tertiary-container">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>check_circle</span>
            +10 bonus trust points will be applied
          </div>
        )}
      </Card>

      <div className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-3">
        <h3 className="font-headline font-bold text-on-surface text-base">Your profile is ready!</h3>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
            <span className="text-sm text-on-surface">Account created</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
            <span className="text-sm text-on-surface">Role selected</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
            <span className="text-sm text-on-surface">Identity verified</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
            <span className="text-sm text-on-surface">Profile completed</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-4">
        <button onClick={onBack} className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-6 py-3 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover text-sm">
          <span className="ghost-border rounded-[10px]" />
          ← Back
        </button>
        <Link href="/feed" className="btn-primary text-sm inline-flex items-center justify-center">
          Enter TrustNet 🚀
        </Link>
      </div>
    </div>
  )
}
