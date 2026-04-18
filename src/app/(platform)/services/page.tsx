'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import { users } from '@/lib/mockData'

const services = [
  { id: '1', userId: '3', title: 'Full-Stack Web Development', rate: '₹3,000/hr', tags: ['React', 'Node.js', 'TypeScript'], rating: 4.9 },
  { id: '2', userId: '6', title: 'AI/ML Consulting & Model Training', rate: '₹5,000/hr', tags: ['Python', 'TensorFlow', 'NLP'], rating: 5.0 },
  { id: '3', userId: '4', title: 'UX Research & Design Strategy', rate: '₹2,500/hr', tags: ['Figma', 'User Research', 'Prototyping'], rating: 4.8 },
  { id: '4', userId: '2', title: 'HealthTech Product Advisory', rate: '₹4,000/hr', tags: ['Product Strategy', 'HealthTech', 'GTM'], rating: 4.9 },
]

export default function ServicesPage() {
  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface mb-2">Services Exchange</h1>
      <p className="text-on-surface-variant text-sm mb-6">Find trust-verified professionals offering B2B services.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((svc) => {
          const user = users.find((u) => u.id === svc.userId)
          return (
            <Card key={svc.id} interactive padding="md">
              <div className="flex items-start gap-3 mb-3">
                <Avatar name={user?.name || ''} size="md" showBadge={true} />
                <div className="min-w-0">
                  <span className="font-headline font-bold text-on-surface text-sm block">{user?.name}</span>
                  <span className="text-xs text-on-surface-variant">{user?.company} · {user?.city}</span>
                </div>
              </div>
              <h3 className="font-headline font-bold text-on-surface text-base mb-2">{svc.title}</h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {svc.tags.map((tag) => (
                  <span key={tag} className="bg-surface-container-low text-on-surface-variant text-xs px-2.5 py-1 rounded-full">{tag}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-primary">{svc.rate}</span>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined fill text-yellow-500" style={{ fontSize: '16px' }}>star</span>
                  <span className="font-mono text-xs font-bold text-on-surface">{svc.rating}</span>
                </div>
              </div>
              <button className="btn-primary w-full mt-4 text-sm">Book Consultation</button>
            </Card>
          )
        })}
      </div>
    </motion.div>
  )
}
