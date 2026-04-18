'use client'

import React, { useState } from 'react'

const filters = {
  type: ['All', 'Job', 'Freelance', 'Partnership'],
  industry: ['FinTech', 'HealthTech', 'EdTech', 'SaaS', 'E-commerce', 'Web3'],
  location: ['Remote', 'Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Chennai'],
}

export default function FilterPanel() {
  const [activeType, setActiveType] = useState('All')
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])

  const toggleIndustry = (ind: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    )
  }

  return (
    <div className="bg-surface-container-low rounded-xl p-5 flex flex-col gap-6 sticky top-20">
      <h3 className="font-headline font-bold text-on-surface text-sm">Filters</h3>

      {/* Type */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide">Type</span>
        <div className="flex flex-wrap gap-1.5">
          {filters.type.map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                activeType === t
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Industry */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide">Industry</span>
        <div className="flex flex-wrap gap-1.5">
          {filters.industry.map((ind) => (
            <button
              key={ind}
              onClick={() => toggleIndustry(ind)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                selectedIndustries.includes(ind)
                  ? 'bg-secondary-container text-on-secondary'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide">Location</span>
        <div className="flex flex-wrap gap-1.5">
          {filters.location.map((loc) => (
            <button
              key={loc}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-surface-container-lowest text-on-surface-variant hover:text-on-surface transition-all duration-150"
            >
              {loc}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
