'use client'

import React, { useState, useEffect } from 'react'
import FaceVerifyCamera from '@/components/trust/FaceVerifyCamera'
import VerificationProgress from '@/components/trust/VerificationProgress'
import SecurityNote from '@/components/trust/SecurityNote'
import AntiSpoofWarning from '@/components/trust/AntiSpoofWarning'
import { livenessPrompts } from '@/lib/mockData'

interface StepVerifyProps {
  onNext: () => void
  onBack: () => void
}

const detectedItems = [
  'Natural eye movement',
  'Micro-facial expressions',
  'Depth mapping',
]

export default function StepVerify({ onNext, onBack }: StepVerifyProps) {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('scanning')
  const [progress, setProgress] = useState(0)
  const [promptIndex, setPromptIndex] = useState(0)

  // Simulate progress animation on mount
  useEffect(() => {
    const targetProgress = 74
    let current = 0
    const interval = setInterval(() => {
      current += 1
      if (current >= targetProgress) {
        clearInterval(interval)
      }
      setProgress(current)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  // Cycle liveness prompts every 3 seconds
  useEffect(() => {
    if (status !== 'scanning') return
    const interval = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % livenessPrompts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [status])

  const currentPrompt = livenessPrompts[promptIndex]

  return (
    <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
      {/* Right Panel (Content & Instructions) */}
      <div className="flex flex-col gap-8 order-1 lg:order-2">
        {/* Header Section */}
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-surface-container-high text-on-surface-variant text-xs font-mono font-medium px-3 py-1 rounded-full uppercase tracking-widest">
              Step 3 of 4
            </span>
            <div className="h-[1px] flex-grow bg-surface-container-highest" />
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-background leading-tight">
            Verify you&apos;re a<br />real human
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
            Liveness detection in under 30 seconds. This ensures the integrity of the TrustNet ecosystem.
          </p>
        </header>

        {/* Progress Section */}
        <VerificationProgress
          progress={progress}
          statusText={status === 'success' ? 'Verification complete!' : 'Verifying liveness...'}
          livenessPrompt={status === 'scanning' ? {
            icon: currentPrompt.icon,
            label: currentPrompt.label,
            instruction: currentPrompt.instruction,
          } : undefined}
        />

        {/* Guidelines Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What we detect */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-on-surface uppercase tracking-wide">
              What we detect
            </h3>
            <ul className="flex flex-col gap-3">
              {detectedItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-container mt-0.5">check_circle</span>
                  <span className="text-sm text-on-surface-variant">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What gets rejected */}
          <AntiSpoofWarning />
        </div>

        {/* Security Note */}
        <SecurityNote />

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          <button onClick={onBack} className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-6 py-3 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover text-sm">
            <span className="ghost-border rounded-[10px]" />
            ← Back
          </button>
          {status === 'success' && (
            <button onClick={onNext} className="btn-primary text-sm">
              Continue →
            </button>
          )}
        </div>
      </div>

      {/* Left Panel (Camera Viewfinder) */}
      <div className="flex justify-center items-center order-2 lg:order-1">
        <FaceVerifyCamera status={status} />
      </div>
    </main>
  )
}
