'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'

const stats = [
  { label: 'Total Users', value: '50,247', icon: 'group', change: '+1,234 this week' },
  { label: 'Verified Users', value: '47,891', icon: 'verified_user', change: '95.3% rate' },
  { label: 'Pending Verifications', value: '156', icon: 'hourglass_top', change: '12 urgent' },
  { label: 'Fraud Reports', value: '3', icon: 'report', change: '0 critical' },
]

export default function AdminDashboard() {
  return (
    <motion.div
      className="p-8 flex flex-col gap-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} padding="md">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '22px' }}>{stat.icon}</span>
              </div>
              <span className="text-xs text-on-surface-variant font-medium uppercase tracking-wide">{stat.label}</span>
            </div>
            <span className="font-mono text-3xl font-bold text-on-surface">{stat.value}</span>
            <span className="text-xs text-on-surface-variant mt-1 block">{stat.change}</span>
          </Card>
        ))}
      </div>

      {/* Activity Chart Placeholder */}
      <Card padding="lg">
        <h2 className="font-headline font-bold text-on-surface text-lg mb-4">Verification Activity (7 days)</h2>
        <div className="h-48 bg-surface-container-low rounded-xl flex items-end justify-around px-4 pb-4">
          {[65, 85, 72, 90, 88, 95, 78].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1 mx-1">
              <div
                className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-primary to-primary-container transition-all duration-300"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] font-mono text-on-surface-variant">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card padding="lg">
        <h2 className="font-headline font-bold text-on-surface text-lg mb-4">Recent Activity</h2>
        <div className="flex flex-col gap-3">
          {[
            { action: 'User verified', user: 'Sneha Reddy', time: '2 min ago', icon: 'check_circle', color: 'text-tertiary-container' },
            { action: 'Fraud report filed', user: 'Anonymous', time: '15 min ago', icon: 'report', color: 'text-error' },
            { action: 'User verified', user: 'Amit Joshi', time: '32 min ago', icon: 'check_circle', color: 'text-tertiary-container' },
            { action: 'Verification failed', user: 'Unknown', time: '1 hr ago', icon: 'cancel', color: 'text-error' },
            { action: 'User verified', user: 'Deepa Menon', time: '2 hrs ago', icon: 'check_circle', color: 'text-tertiary-container' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container-low transition-colors">
              <span className={`material-symbols-outlined ${item.color}`} style={{ fontSize: '20px' }}>{item.icon}</span>
              <span className="text-sm text-on-surface flex-1">{item.action} — <span className="font-medium">{item.user}</span></span>
              <span className="text-xs text-on-surface-variant font-mono">{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}
