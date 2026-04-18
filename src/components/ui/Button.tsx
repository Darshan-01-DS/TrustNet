'use client'

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'ai-chip' | 'danger'
  loading?: boolean
  icon?: string
  children: React.ReactNode
}

const variantClasses: Record<string, string> = {
  primary: 'btn-primary',
  ghost:
    'bg-surface-container-lowest text-on-surface font-headline font-semibold rounded-[10px] px-6 py-3 relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover active:scale-[0.98] active:translate-y-0',
  'ai-chip':
    'bg-secondary-container text-on-secondary font-headline font-semibold rounded-full px-5 py-2 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover active:scale-[0.98] active:translate-y-0',
  danger:
    'bg-error text-on-primary font-headline font-semibold rounded-[10px] px-6 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover active:scale-[0.98] active:translate-y-0',
}

export default function Button({
  variant = 'primary',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${variantClasses[variant]} inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        disabled || loading ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {variant === 'ghost' && (
        <span className="ghost-border rounded-[10px]" />
      )}
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {icon && !loading && (
        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
          {icon}
        </span>
      )}
      {children}
    </button>
  )
}
