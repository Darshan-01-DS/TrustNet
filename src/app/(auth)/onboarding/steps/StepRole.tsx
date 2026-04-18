'use client'

import React, { useState } from 'react'

interface StepRoleProps {
  onNext: () => void
  onBack: () => void
}

const roles = [
  { id: 'professional', icon: 'person', label: 'Professional', desc: 'Looking for opportunities, networking, and growth' },
  { id: 'founder', icon: 'rocket_launch', label: 'Founder', desc: 'Building a startup, hiring, and finding partners' },
  { id: 'freelancer', icon: 'work', label: 'Freelancer', desc: 'Offering services, finding clients, and building reputation' },
  { id: 'investor', icon: 'account_balance', label: 'Investor', desc: 'Discovering startups, due diligence, and deal flow' },
  { id: 'recruiter', icon: 'group_add', label: 'Recruiter', desc: 'Finding verified talent with trust-based filtering' },
  { id: 'student', icon: 'school', label: 'Student', desc: 'Internships, mentorship, and career exploration' },
]

export default function StepRole({ onNext, onBack }: StepRoleProps) {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-3xl font-bold text-on-background mb-2">What describes you best?</h1>
        <p className="text-on-surface-variant text-base">Choose your primary role. You can change this later.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => setSelected(role.id)}
            className={`flex items-start gap-4 p-4 rounded-xl text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover ${
              selected === role.id
                ? 'bg-primary-fixed ring-2 ring-primary'
                : 'bg-surface-container-lowest shadow-ambient'
            } relative overflow-hidden`}
          >
            <div className="ghost-border" />
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              selected === role.id ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'
            }`}>
              <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>{role.icon}</span>
            </div>
            <div>
              <span className={`text-sm font-headline font-bold ${selected === role.id ? 'text-primary' : 'text-on-surface'}`}>
                {role.label}
              </span>
              <p className="text-xs text-on-surface-variant mt-0.5">{role.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-4">
        <button onClick={onBack} className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-6 py-3 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover text-sm">
          <span className="ghost-border rounded-[10px]" />
          ← Back
        </button>
        <button onClick={onNext} disabled={!selected} className={`btn-primary text-sm ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}>
          Continue →
        </button>
      </div>
    </div>
  )
}
