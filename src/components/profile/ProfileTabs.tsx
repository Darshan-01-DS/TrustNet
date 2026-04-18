'use client'

import React from 'react'
import Tabs from '@/components/ui/Tabs'
import Card from '@/components/ui/Card'
import AITipCard from '@/components/ai/AITipCard'

const tabs = [
  { id: 'about', label: 'About', icon: 'person' },
  { id: 'posts', label: 'Posts', icon: 'article' },
  { id: 'endorsements', label: 'Endorsements', icon: 'thumb_up' },
  { id: 'certifications', label: 'Certifications', icon: 'workspace_premium' },
]

export default function ProfileTabs() {
  return (
    <Tabs tabs={tabs} defaultTab="about">
      {(activeTab) => (
        <div className="flex flex-col gap-4">
          {activeTab === 'about' && (
            <>
              <AITipCard
                tip="Complete your professional certifications section to boost your trust score by 5 points."
                ctaText="Add certifications"
              />
              <Card padding="md">
                <h3 className="font-headline font-bold text-on-surface mb-3">Experience</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>business</span>
                    </div>
                    <div>
                      <p className="font-medium text-on-surface text-sm">Senior Engineer</p>
                      <p className="text-on-surface-variant text-xs">Razorpay · 2023 — Present · Bengaluru</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>business</span>
                    </div>
                    <div>
                      <p className="font-medium text-on-surface text-sm">Software Developer</p>
                      <p className="text-on-surface-variant text-xs">Paytm · 2020 — 2023 · Noida</p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card padding="md">
                <h3 className="font-headline font-bold text-on-surface mb-3">Education</h3>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>school</span>
                  </div>
                  <div>
                    <p className="font-medium text-on-surface text-sm">B.Tech Computer Science</p>
                    <p className="text-on-surface-variant text-xs">IIT Delhi · 2016 — 2020</p>
                  </div>
                </div>
              </Card>
            </>
          )}
          {activeTab === 'posts' && (
            <Card padding="md">
              <p className="text-on-surface-variant text-sm">Recent posts will appear here.</p>
            </Card>
          )}
          {activeTab === 'endorsements' && (
            <Card padding="md">
              <p className="text-on-surface-variant text-sm">56 professional endorsements received.</p>
            </Card>
          )}
          {activeTab === 'certifications' && (
            <Card padding="md">
              <p className="text-on-surface-variant text-sm">Add your professional certifications to boost your trust score.</p>
            </Card>
          )}
        </div>
      )}
    </Tabs>
  )
}
