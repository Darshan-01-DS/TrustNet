'use client'

import React from 'react'
import Input from '@/components/ui/Input'

interface StepProfileProps {
  onNext: () => void
  onBack: () => void
}

export default function StepProfile({ onNext, onBack }: StepProfileProps) {
  return (
    <div className="max-w-lg mx-auto flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-3xl font-bold text-on-background mb-2">Complete your profile</h1>
        <p className="text-on-surface-variant text-base">Help verified professionals find and connect with you.</p>
      </header>

      <div className="flex flex-col gap-4">
        <Input label="Job Title" placeholder="e.g. Senior Software Engineer" icon="work" />
        <Input label="Company" placeholder="e.g. Razorpay" icon="business" />
        <Input label="City" placeholder="e.g. Bengaluru" icon="location_on" />
        <Input label="Industry" placeholder="e.g. FinTech" icon="category" />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-on-surface-variant">Bio</label>
          <textarea
            className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface font-body text-sm border-none outline-none focus:ring-2 focus:ring-primary resize-none h-24 placeholder:text-outline transition-all duration-200"
            placeholder="Tell the TrustNet community about yourself..."
          />
        </div>
        <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/yourprofile" icon="link" />
      </div>

      <div className="flex justify-between mt-4">
        <button onClick={onBack} className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-6 py-3 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover text-sm">
          <span className="ghost-border rounded-[10px]" />
          ← Back
        </button>
        <button onClick={onNext} className="btn-primary text-sm">
          Continue →
        </button>
      </div>
    </div>
  )
}
