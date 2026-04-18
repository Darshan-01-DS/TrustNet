'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import VerifiedBadge from '@/components/trust/VerifiedBadge'
import TrustScoreGauge from '@/components/trust/TrustScoreGauge'

const features = [
  { icon: 'verified_user', title: 'Face Verification', desc: 'AI-powered liveness detection ensures every profile is a real human. No bots, no fakes.' },
  { icon: 'lock', title: 'Escrow Payments', desc: 'Funds held securely and released only after service delivery. Zero-risk transactions.' },
  { icon: 'auto_awesome', title: 'AI Matching', desc: 'Smart recommendations connecting you with verified professionals who match your needs.' },
  { icon: 'shield', title: 'Trust Scores', desc: 'Transparent, earned trust scores based on verification, endorsements, and activity.' },
  { icon: 'group', title: 'Verified Network', desc: 'Connect only with trust-verified professionals. Every interaction backed by real identity.' },
  { icon: 'trending_up', title: 'Growth Rewards', desc: 'Earn points and badges for building trust. Referral rewards that actually matter.' },
]

const stats = [
  { value: '50K+', label: 'Verified Professionals' },
  { value: '₹12Cr', label: 'Secured in Escrow' },
  { value: '95%', label: 'Trust Score Average' },
  { value: '0', label: 'Fraud Cases' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary-container selection:text-on-primary-container">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-surface-container-lowest/80 backdrop-blur-xl" style={{ boxShadow: '0 1px 0 rgba(196,197,213,0.15)' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '20px' }}>shield</span>
            </div>
            <span className="font-headline text-xl font-bold text-on-background">TrustNet</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-on-surface-variant hover:text-on-surface text-sm font-medium transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/onboarding" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="inline-flex items-center gap-2 mb-6">
          <VerifiedBadge size="md" />
          <span className="bg-surface-container-high text-on-surface-variant text-xs font-mono font-medium px-3 py-1 rounded-full uppercase tracking-widest">
            Trust-First Platform
          </span>
        </div>
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-on-background leading-tight max-w-4xl">
          The professional network you can
          <span className="text-primary"> actually trust</span>
        </h1>
        <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-2xl mt-6">
          Every profile verified. Every transaction secured. AI-powered matching with trust-scored professionals across India.
        </p>
        <div className="flex items-center gap-4 mt-8">
          <Link href="/onboarding" className="btn-primary text-base px-8 py-4">
            Join TrustNet →
          </Link>
          <Link href="/feed" className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-8 py-4 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover text-base">
            <span className="ghost-border rounded-[10px]" />
            Explore Platform
          </Link>
        </div>
        <div className="mt-6 flex items-center gap-2 text-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
          Free forever for professionals
          <span className="mx-2">·</span>
          <span className="material-symbols-outlined text-tertiary-container" style={{ fontSize: '18px' }}>check_circle</span>
          No data selling
        </div>
      </motion.section>

      {/* Stats Bar */}
      <section className="bg-surface-container-low py-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-on-surface-variant mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-background">
            Built on trust, powered by AI
          </h2>
          <p className="text-on-surface-variant text-lg mt-3 max-w-xl mx-auto">
            Every feature designed to ensure authentic, secure professional connections.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="bg-surface-container-lowest rounded-xl p-6 shadow-ambient relative overflow-hidden card-interactive"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="ghost-border" />
              <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center mb-4">
                <span className="material-symbols-outlined fill text-primary" style={{ fontSize: '24px' }}>{f.icon}</span>
              </div>
              <h3 className="font-headline font-bold text-on-surface text-lg mb-2">{f.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Score Demo */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="font-headline text-3xl font-bold text-on-background mb-4">
              Your trust score speaks for you
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
              Built through verified actions — face verification, endorsements, successful transactions, and consistent activity. Not follower counts.
            </p>
            <div className="flex flex-col gap-3">
              {['Face Verification', 'Professional Endorsements', 'Escrow Transactions', 'Activity Consistency'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary-container">check_circle</span>
                  <span className="text-sm text-on-surface">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0">
            <TrustScoreGauge score={87} size="lg" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-background mb-4">
          Ready to join the trust revolution?
        </h2>
        <p className="text-on-surface-variant text-lg max-w-xl mx-auto mb-8">
          Verify your identity once. Access a world of trusted professional opportunities.
        </p>
        <Link href="/onboarding" className="btn-primary text-base px-10 py-4 inline-block">
          Create Your Verified Profile →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-low py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="material-symbols-outlined fill text-on-primary" style={{ fontSize: '14px' }}>shield</span>
            </div>
            <span className="font-headline text-sm font-bold text-on-surface-variant">TrustNet</span>
          </div>
          <span className="text-xs text-on-surface-variant">© 2026 TrustNet. Built for the trust-first economy.</span>
        </div>
      </footer>
    </div>
  )
}
