'use client'

import React, { useState } from 'react'

interface TabsProps {
  tabs: { id: string; label: string; icon?: string }[]
  defaultTab?: string
  onChange?: (id: string) => void
  children: (activeTab: string) => React.ReactNode
}

export default function Tabs({ tabs, defaultTab, onChange, children }: TabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id || '')

  const handleClick = (id: string) => {
    setActive(id)
    onChange?.(id)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Tab buttons — no underlines, tonal shift */}
      <div className="flex gap-1 bg-surface-container-low rounded-xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleClick(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
              ${
                active === tab.id
                  ? 'bg-surface-container-lowest text-primary font-semibold shadow-ambient'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
          >
            {tab.icon && (
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                {tab.icon}
              </span>
            )}
            {tab.label}
          </button>
        ))}
      </div>
      {/* Tab content */}
      <div>{children(active)}</div>
    </div>
  )
}
