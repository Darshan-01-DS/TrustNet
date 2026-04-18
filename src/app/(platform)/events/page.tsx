'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import EventCard from '@/components/events/EventCard'
import { events } from '@/lib/mockData'

const categories = ['All', 'Conference', 'Workshop', 'Networking', 'Hackathon']

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? events : events.filter((e) => e.category === activeCategory)

  return (
    <motion.div
      className="max-w-6xl mx-auto px-6 py-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h1 className="font-headline text-2xl font-bold text-on-surface mb-6">Events</h1>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface shadow-ambient'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Event grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </motion.div>
  )
}
