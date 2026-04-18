'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Stepper from '@/components/ui/Stepper'
import StepAccount from './steps/StepAccount'
import StepRole from './steps/StepRole'
import StepVerify from './steps/StepVerify'
import StepProfile from './steps/StepProfile'
import StepReferral from './steps/StepReferral'

const steps = [
  { label: 'Account' },
  { label: 'Role' },
  { label: 'Verify' },
  { label: 'Profile' },
  { label: 'Referral' },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)

  const stepComponents = [
    <StepAccount key="account" onNext={() => setCurrentStep(1)} />,
    <StepRole key="role" onNext={() => setCurrentStep(2)} onBack={() => setCurrentStep(0)} />,
    <StepVerify key="verify" onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />,
    <StepProfile key="profile" onNext={() => setCurrentStep(4)} onBack={() => setCurrentStep(2)} />,
    <StepReferral key="referral" onBack={() => setCurrentStep(3)} />,
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 p-6">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '20px' }}>shield</span>
        </div>
        <span className="font-headline text-xl font-bold text-on-background">TrustNet</span>
      </div>

      {/* Stepper */}
      <div className="px-6 py-4">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      {/* Step Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            className="w-full max-w-5xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {stepComponents[currentStep]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
