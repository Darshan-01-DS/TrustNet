'use client'

import React from 'react'
import { motion } from 'framer-motion'
import FaceVerifyCamera from '@/components/trust/FaceVerifyCamera'
import VerificationProgress from '@/components/trust/VerificationProgress'
import SecurityNote from '@/components/trust/SecurityNote'
import AntiSpoofWarning from '@/components/trust/AntiSpoofWarning'
import { useFaceVerify } from '@/hooks/useFaceVerify'
import { livenessPrompts } from '@/lib/mockData'

export default function VerifyPage() {
  const { status, progress, currentPromptIndex } = useFaceVerify()
  const prompt = livenessPrompts[currentPromptIndex]

  return (
    <motion.div
      className="max-w-6xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center min-h-[70vh]">
        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <header className="flex flex-col gap-3">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-on-background leading-tight">
              Face Verification
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
              Complete your identity verification to unlock full platform access.
            </p>
          </header>

          <VerificationProgress
            progress={progress}
            statusText={status === 'success' ? 'Verified!' : 'Verifying liveness...'}
            livenessPrompt={status === 'scanning' ? {
              icon: prompt.icon,
              label: prompt.label,
              instruction: prompt.instruction,
            } : undefined}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-on-surface uppercase tracking-wide">What we detect</h3>
              <ul className="flex flex-col gap-3">
                {['Natural eye movement', 'Micro-facial expressions', 'Depth mapping'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-tertiary-container mt-0.5">check_circle</span>
                    <span className="text-sm text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <AntiSpoofWarning />
          </div>

          <SecurityNote />
        </div>

        <div className="flex justify-center items-center order-2 lg:order-1">
          <FaceVerifyCamera status={status} />
        </div>
      </main>
    </motion.div>
  )
}
