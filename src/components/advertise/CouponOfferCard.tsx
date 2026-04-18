'use client'

import React, { useState, useEffect } from 'react'
import Card from '@/components/ui/Card'

export default function CouponOfferCard() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 12 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        seconds -= 1
        if (seconds < 0) { seconds = 59; minutes -= 1 }
        if (minutes < 0) { minutes = 59; hours -= 1 }
        if (hours < 0) { hours = 0; minutes = 0; seconds = 0 }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-xl p-[2px] overflow-hidden" style={{ background: 'linear-gradient(135deg, #00288e, #1e40af, #712ae2)' }}>
      <Card padding="lg" className="rounded-[10px]">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <span className="bg-secondary-container text-on-secondary text-xs font-mono font-bold px-3 py-1 rounded-full">
              LIMITED OFFER
            </span>
            <h2 className="font-headline text-2xl font-bold text-on-surface mt-3">
              50% off your first campaign
            </h2>
            <p className="text-on-surface-variant text-sm mt-2">
              Launch your first TrustNet ad campaign with verified audience targeting at half price. Trust-verified reach only.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {[
              { value: timeLeft.hours, label: 'HRS' },
              { value: timeLeft.minutes, label: 'MIN' },
              { value: timeLeft.seconds, label: 'SEC' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <span className="font-mono text-3xl font-bold text-primary bg-surface-container-low rounded-xl w-16 h-16 flex items-center justify-center">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-mono text-on-surface-variant mt-1">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <button className="btn-primary mt-4 text-sm">Claim Offer →</button>
      </Card>
    </div>
  )
}
