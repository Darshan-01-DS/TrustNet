'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'

const quickActions = [
  { label: 'Find connections', icon: 'group_add' },
  { label: 'Improve profile', icon: 'person_search' },
  { label: 'Job recommendations', icon: 'work' },
  { label: 'Boost trust score', icon: 'trending_up' },
]

export default function AIAssistantPanel() {
  const { isAIPanelOpen, toggleAIPanel } = useUIStore()
  const [message, setMessage] = useState('')

  return (
    <AnimatePresence>
      {isAIPanelOpen && (
        <motion.div
          className="fixed right-0 top-0 bottom-0 w-[380px] bg-surface-container-lowest z-[60] flex flex-col"
          style={{ boxShadow: '-4px 0 32px rgba(0,0,0,0.08)' }}
          initial={{ x: 380 }}
          animate={{ x: 0 }}
          exit={{ x: 380 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-secondary font-headline font-bold">✦ TrustNet AI</span>
              <span className="bg-surface-container-high text-on-surface-variant text-xs font-mono px-2 py-0.5 rounded-full">
                Feed
              </span>
            </div>
            <button
              onClick={toggleAIPanel}
              className="p-1 rounded-lg hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-3">
            {/* AI message */}
            <div className="bg-surface-container-low text-on-surface rounded-xl rounded-bl-sm p-3 text-sm leading-relaxed max-w-[90%]">
              👋 Hi Arjun! I noticed your trust score is at 87. Here are some tips to boost it to 90+
            </div>
            <div className="bg-surface-container-low text-on-surface rounded-xl rounded-bl-sm p-3 text-sm leading-relaxed max-w-[90%]">
              Complete your face verification and add 2 more professional endorsements for the fastest boost.
            </div>
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-3 grid grid-cols-2 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                className="bg-secondary-container text-on-secondary text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{action.icon}</span>
                {action.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 flex gap-2 flex-shrink-0">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask TrustNet AI..."
              className="flex-1 bg-surface-container-low border-none outline-none rounded-xl px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary"
            />
            <button className="btn-primary rounded-xl px-4 py-3 flex-shrink-0">
              <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '20px' }}>send</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
