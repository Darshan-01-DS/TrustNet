'use client'

import React from 'react'

const rejectedItems = [
  'Static photographs',
  'Digital screens',
  'Masks or deepfakes',
]

export default function AntiSpoofWarning() {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-on-surface uppercase tracking-wide">
        What gets rejected
      </h3>
      <ul className="flex flex-col gap-3">
        {rejectedItems.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="material-symbols-outlined text-error mt-0.5">
              cancel
            </span>
            <span className="text-sm text-on-surface-variant">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
