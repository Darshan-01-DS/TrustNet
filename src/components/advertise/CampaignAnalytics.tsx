'use client'

import React from 'react'
import Card from '@/components/ui/Card'

const stats = [
  { label: 'Impressions', value: '24,580', change: '+12%', icon: 'visibility' },
  { label: 'Clicks', value: '1,847', change: '+8%', icon: 'touch_app' },
  { label: 'Conversions', value: '234', change: '+15%', icon: 'check_circle' },
  { label: 'Spend', value: '₹8,420', change: '-5%', icon: 'currency_rupee' },
]

export default function CampaignAnalytics() {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-headline font-bold text-on-surface text-lg">Campaign Performance</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} padding="md">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>{stat.icon}</span>
              <span className="text-xs text-on-surface-variant font-medium uppercase tracking-wide">{stat.label}</span>
            </div>
            <div className="font-mono text-2xl font-bold text-on-surface">{stat.value}</div>
            <span className={`text-xs font-mono font-semibold ${stat.change.startsWith('+') ? 'text-tertiary-container' : 'text-error'}`}>
              {stat.change}
            </span>
          </Card>
        ))}
      </div>
      
      {/* Chart placeholder */}
      <Card padding="lg">
        <h4 className="font-headline font-bold text-on-surface text-sm mb-4">Performance Over Time</h4>
        <div className="h-48 bg-surface-container-low rounded-xl flex items-center justify-center">
          <div className="flex items-end gap-2 h-32">
            {[40, 65, 50, 80, 70, 90, 85, 95, 75, 88, 92, 78].map((h, i) => (
              <div
                key={i}
                className="w-6 rounded-t-lg bg-gradient-to-t from-primary to-primary-container transition-all duration-300"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
