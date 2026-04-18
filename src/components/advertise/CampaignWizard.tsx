'use client'

import React, { useState } from 'react'
import Stepper from '@/components/ui/Stepper'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'

const steps = [
  { label: 'Audience' },
  { label: 'Content' },
  { label: 'Budget' },
  { label: 'Review' },
]

export default function CampaignWizard() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <div className="flex flex-col gap-8">
      <Stepper steps={steps} currentStep={currentStep} />

      <Card padding="lg">
        {currentStep === 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-headline font-bold text-on-surface text-lg">Define Your Audience</h3>
            <p className="text-sm text-on-surface-variant">Target verified professionals by industry, location, and trust score.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Industry" placeholder="e.g. FinTech, HealthTech" icon="category" />
              <Input label="Location" placeholder="e.g. Bengaluru, Mumbai" icon="location_on" />
              <Input label="Min Trust Score" placeholder="e.g. 70" icon="verified_user" />
              <Input label="Role" placeholder="e.g. Founder, Developer" icon="person" />
            </div>
          </div>
        )}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-headline font-bold text-on-surface text-lg">Create Your Ad</h3>
            <Input label="Headline" placeholder="Compelling headline for your campaign" />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-on-surface-variant">Description</label>
              <textarea
                className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface font-body text-sm border-none outline-none focus:ring-2 focus:ring-primary resize-none h-32 placeholder:text-outline"
                placeholder="Write a compelling description..."
              />
            </div>
          </div>
        )}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-headline font-bold text-on-surface text-lg">Set Your Budget</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Daily Budget (₹)" placeholder="e.g. 500" icon="currency_rupee" />
              <Input label="Duration (days)" placeholder="e.g. 30" icon="schedule" />
            </div>
            <Card padding="sm" className="bg-surface-container-low">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Estimated reach</span>
                <span className="font-mono text-lg font-bold text-primary">12,400 professionals</span>
              </div>
            </Card>
          </div>
        )}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-headline font-bold text-on-surface text-lg">Review & Launch</h3>
            <p className="text-sm text-on-surface-variant">Review your campaign settings before launching.</p>
            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2">
              <div className="flex justify-between"><span className="text-sm text-on-surface-variant">Audience</span><span className="text-sm font-medium text-on-surface">FinTech, Bengaluru, 70+ Trust</span></div>
              <div className="flex justify-between"><span className="text-sm text-on-surface-variant">Budget</span><span className="font-mono text-sm font-bold text-primary">₹500/day × 30 days</span></div>
              <div className="flex justify-between"><span className="text-sm text-on-surface-variant">Total</span><span className="font-mono text-sm font-bold text-primary">₹15,000</span></div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className={`bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-5 py-2.5 text-sm relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover ${currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={currentStep === 0}
          >
            <span className="ghost-border rounded-[10px]" />
            Back
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
            className="btn-primary text-sm"
          >
            {currentStep === steps.length - 1 ? 'Launch Campaign 🚀' : 'Continue →'}
          </button>
        </div>
      </Card>
    </div>
  )
}
