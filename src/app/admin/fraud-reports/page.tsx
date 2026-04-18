'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'

const reports = [
  { id: '1', reporter: 'Arjun Sharma', target: 'Unknown User #4891', reason: 'Suspicious profile — AI-generated headshot', severity: 'Medium', time: '15 min ago' },
  { id: '2', reporter: 'Priya Patel', target: 'Fake Company LLC', reason: 'Fraudulent job posting requesting payment', severity: 'High', time: '2 hrs ago' },
  { id: '3', reporter: 'System Auto', target: 'User #7723', reason: 'Failed liveness check 3 times — possible spoofing', severity: 'Low', time: '5 hrs ago' },
]

const severityColors: Record<string, string> = {
  High: 'bg-error text-on-primary',
  Medium: 'bg-surface-container-high text-on-surface-variant',
  Low: 'bg-surface-container-low text-on-surface-variant',
}

export default function FraudReportsPage() {
  return (
    <motion.div
      className="p-8 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface">Fraud Reports</h1>

      <div className="flex flex-col gap-3">
        {reports.map((report) => (
          <Card key={report.id} padding="md">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-error-container flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-on-error-container" style={{ fontSize: '22px' }}>report</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-headline font-bold text-on-surface text-sm">{report.target}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${severityColors[report.severity]}`}>
                    {report.severity}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant">{report.reason}</p>
                <span className="text-xs text-on-surface-variant mt-1 block">Reported by {report.reporter} · {report.time}</span>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="text-xs text-primary font-semibold hover:underline">Investigate</button>
                <button className="text-xs text-on-surface-variant hover:text-on-surface">Dismiss</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}
