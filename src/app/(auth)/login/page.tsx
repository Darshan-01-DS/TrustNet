'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Input from '@/components/ui/Input'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '24px' }}>shield</span>
          </div>
          <span className="font-headline text-2xl font-bold text-on-background">TrustNet</span>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-ambient relative overflow-hidden">
          <div className="ghost-border" />
          <h1 className="font-headline text-2xl font-bold text-on-surface text-center mb-2">Welcome back</h1>
          <p className="text-on-surface-variant text-sm text-center mb-6">Sign in to your verified account</p>

          <div className="flex flex-col gap-4">
            <Input label="Email" type="email" placeholder="arjun@example.com" icon="mail" />
            <Input label="Password" type="password" placeholder="••••••••" icon="lock" />
            <button className="btn-primary w-full mt-2">Sign In</button>
          </div>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-surface-container-highest" />
            <span className="text-xs text-on-surface-variant">or</span>
            <div className="flex-1 h-[1px] bg-surface-container-highest" />
          </div>

          <button className="w-full bg-surface-container-low text-on-surface font-medium rounded-xl px-4 py-3 text-sm flex items-center justify-center gap-2 hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>g_mobiledata</span>
            Continue with Google
          </button>

          <p className="text-center text-sm text-on-surface-variant mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/onboarding" className="text-primary font-semibold hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
