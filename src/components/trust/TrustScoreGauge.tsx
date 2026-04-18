'use client'

import React, { useEffect, useState } from 'react'

interface TrustScoreGaugeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 80, md: 120, lg: 160 }

function getColor(score: number) {
  if (score <= 40) return '#ba1a1a'
  if (score <= 70) return '#d97706'
  return '#003d28'
}

export default function TrustScoreGauge({ score, size = 'md', className = '' }: TrustScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const px = sizeMap[size]
  const strokeWidth = 8
  const radius = (px - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = (animatedScore / 100) * circumference
  const color = getColor(score)

  useEffect(() => {
    let start = 0
    const duration = 1200
    const startTime = performance.now()

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime
      const pct = Math.min(elapsed / duration, 1)
      // ease-out
      const eased = 1 - Math.pow(1 - pct, 3)
      start = Math.round(eased * score)
      setAnimatedScore(start)
      if (pct < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [score])

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: px, height: px }}>
      <svg width={px} height={px} className="-rotate-90">
        {/* Track */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke="#00563a"
          strokeWidth={strokeWidth}
          opacity={0.3}
        />
        {/* Progress */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="transition-all duration-300"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-bold" style={{ color, fontSize: px * 0.22 }}>
          {animatedScore}
        </span>
        <span className="text-on-surface-variant" style={{ fontSize: px * 0.09 }}>
          Trust Score
        </span>
      </div>
    </div>
  )
}
