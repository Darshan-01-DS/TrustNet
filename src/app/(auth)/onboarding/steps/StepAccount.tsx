'use client'

import React from 'react'
import Input from '@/components/ui/Input'

interface StepAccountProps {
  onNext: () => void
}

export default function StepAccount({ onNext }: StepAccountProps) {
  return (
    <div className="max-w-md mx-auto flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-3xl font-bold text-on-background mb-2">Create your account</h1>
        <p className="text-on-surface-variant text-base">Join the trust-first professional ecosystem.</p>
      </header>

      <div className="flex flex-col gap-4">
        <Input label="Full Name" placeholder="Arjun Sharma" icon="person" />
        <Input label="Email" type="email" placeholder="arjun@example.com" icon="mail" />
        <Input label="Password" type="password" placeholder="Create a strong password" icon="lock" />
        <Input label="Phone" type="tel" placeholder="+91 98765 43210" icon="phone" />
      </div>

      <button onClick={onNext} className="btn-primary w-full mt-2">
        Continue →
      </button>

      <p className="text-xs text-on-surface-variant text-center">
        By continuing, you agree to TrustNet&apos;s Terms of Service and Privacy Policy.
      </p>
    </div>
  )
}
