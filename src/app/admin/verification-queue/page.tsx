'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'

const queue = [
  { id: '1', name: 'Sneha Reddy', role: 'UX Designer', city: 'Hyderabad', submitted: '5 min ago', status: 'pending' },
  { id: '2', name: 'Amit Joshi', role: 'Backend Dev', city: 'Pune', submitted: '12 min ago', status: 'pending' },
  { id: '3', name: 'Deepa Menon', role: 'Product Manager', city: 'Kochi', submitted: '25 min ago', status: 'reviewing' },
  { id: '4', name: 'Rajesh Kumar', role: 'Data Scientist', city: 'Delhi', submitted: '1 hr ago', status: 'pending' },
  { id: '5', name: 'Meera Iyer', role: 'Marketing Lead', city: 'Chennai', submitted: '2 hrs ago', status: 'pending' },
]

export default function VerificationQueuePage() {
  return (
    <motion.div
      className="p-8 flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-bold text-on-surface">Verification Queue</h1>
        <Badge variant="status">{queue.length} pending</Badge>
      </div>

      <div className="flex flex-col gap-3">
        {queue.map((item) => (
          <Card key={item.id} padding="md">
            <div className="flex items-center gap-4">
              <Avatar name={item.name} size="md" showBadge={false} />
              <div className="flex-1 min-w-0">
                <span className="font-headline font-bold text-on-surface text-sm">{item.name}</span>
                <span className="text-xs text-on-surface-variant block">{item.role} · {item.city}</span>
              </div>
              <span className="text-xs font-mono text-on-surface-variant">{item.submitted}</span>
              <div className="flex gap-2">
                <button className="btn-primary text-xs px-4 py-2">Approve</button>
                <button className="bg-error-container text-on-error-container text-xs font-semibold px-4 py-2 rounded-[10px] transition-all hover:-translate-y-0.5">
                  Reject
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}
