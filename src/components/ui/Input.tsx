'use client'

import React, { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-on-surface-variant">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" style={{ fontSize: '20px' }}>
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface font-body text-sm
              border-none outline-none
              focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:bg-surface-container-lowest
              placeholder:text-outline transition-all duration-200
              ${icon ? 'pl-10' : ''}
              ${error ? 'ring-2 ring-error' : ''}
              ${className}`}
            {...props}
          />
        </div>
        {error && (
          <span className="text-xs text-error font-medium">{error}</span>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
