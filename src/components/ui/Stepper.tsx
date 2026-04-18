'use client'

import React from 'react'

interface StepperProps {
  steps: { label: string }[]
  currentStep: number
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center gap-0 w-full max-w-2xl mx-auto">
      {steps.map((step, idx) => {
        const isActive = idx === currentStep
        const isCompleted = idx < currentStep

        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono font-bold transition-all duration-300 ${
                  isCompleted
                    ? 'bg-tertiary-container text-on-tertiary'
                    : isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>check</span>
                ) : (
                  idx + 1
                )}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'text-primary'
                    : isCompleted
                    ? 'text-tertiary-container'
                    : 'text-on-surface-variant'
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`h-[1px] flex-1 mx-2 ${
                  idx < currentStep
                    ? 'bg-tertiary-container'
                    : 'bg-surface-container-highest'
                }`}
              />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
