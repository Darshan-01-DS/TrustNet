'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import { users } from '@/lib/mockData'

export default function NetworkPage() {
  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface mb-6">Your Network</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <Card key={user.id} interactive padding="md">
            <div className="flex flex-col items-center text-center gap-3">
              <Avatar name={user.name} size="lg" showBadge={user.verified} />
              <div>
                <h3 className="font-headline font-bold text-on-surface text-sm">{user.name}</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">{user.role}</p>
                <p className="text-xs text-on-surface-variant">{user.company} · {user.city}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="verified">Verified</Badge>
                <span className="font-mono text-xs font-bold text-primary">{user.trustScore}</span>
              </div>
              <div className="flex gap-2 w-full mt-2">
                <button className="btn-primary flex-1 text-xs py-2">Connect</button>
                <button className="bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-4 py-2 text-xs relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover flex-1">
                  <span className="ghost-border rounded-[10px]" />
                  Message
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}
