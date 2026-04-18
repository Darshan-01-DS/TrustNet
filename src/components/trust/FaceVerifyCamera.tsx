'use client'

import React from 'react'

interface FaceVerifyCameraProps {
  status: 'idle' | 'scanning' | 'success' | 'failed'
}

export default function FaceVerifyCamera({ status }: FaceVerifyCameraProps) {
  const isScanning = status === 'scanning'
  const isSuccess = status === 'success'
  const isFailed = status === 'failed'

  return (
    <div className="flex justify-center items-center">
      {/* Viewfinder Container */}
      <div
        className={`relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] bg-surface-container-lowest rounded-3xl shadow-hover transition-transform duration-300 overflow-hidden flex items-center justify-center group p-2 ${
          isFailed ? 'animate-shake' : ''
        }`}
      >
        {/* Inner Camera Area */}
        <div className="relative w-full h-full bg-surface-container-high rounded-[1.25rem] overflow-hidden">
          {/* Camera Feed Image */}
          <img
            alt="Camera feed"
            className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-125 saturate-50 mix-blend-luminosity opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMfsxO9XLUCVsNNoyKzaS75OxaEhO2q2roj1ppYd7QJuYFZbyqIteGOc7mHrd86x_eUt59XlMtOUUPP3zclKxLYfU_K-mWPcCT72DnaZZR1ox3-5mjDAfoWIIPddnkozgqlZ95TvtmV6Ku08StSzW64x_SoczoYh5XRiXUf177lGGTj7NxmCRcfYNbH4tPaM2PMogKBUqsO0v9WE8XfZqL0Uvn5GPva1P7Ab5yQlS2hb5kPuy9blEGRJd1Ow71-q_uFMrRC16l7WLX"
          />

          {/* Outer Detection Ring */}
          <div
            className={`absolute inset-0 border-[3px] rounded-[1.25rem] opacity-80 ${
              isFailed ? 'border-error' : 'border-primary'
            }`}
          />
          <div className="absolute inset-2 border border-tertiary-container/40 rounded-xl" />

          {/* Corner Brackets */}
          {/* Top Left */}
          <div
            className={`absolute top-6 left-6 w-12 h-12 border-t-[4px] border-l-[4px] border-primary rounded-tl-lg ${
              isScanning ? 'bracket-pulse' : ''
            }`}
          />
          {/* Top Right */}
          <div
            className={`absolute top-6 right-6 w-12 h-12 border-t-[4px] border-r-[4px] border-primary rounded-tr-lg ${
              isScanning ? 'bracket-pulse' : ''
            }`}
          />
          {/* Bottom Left */}
          <div
            className={`absolute bottom-6 left-6 w-12 h-12 border-b-[4px] border-l-[4px] border-primary rounded-bl-lg ${
              isScanning ? 'bracket-pulse' : ''
            }`}
          />
          {/* Bottom Right */}
          <div
            className={`absolute bottom-6 right-6 w-12 h-12 border-b-[4px] border-r-[4px] border-primary rounded-br-lg ${
              isScanning ? 'bracket-pulse' : ''
            }`}
          />

          {/* Face Outline Oval */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 sm:w-56 sm:h-72 border-2 border-dashed border-white/60 rounded-[4rem] mix-blend-overlay" />

          {/* Scanning Line Effect */}
          {isScanning && (
            <div className="scan-line absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-70 blur-[1px]" />
          )}

          {/* Crosshairs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 opacity-30 flex items-center justify-center">
            <div className="w-full h-[1px] bg-white" />
            <div className="absolute w-[1px] h-full bg-white" />
          </div>

          {/* Status Pill */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-outline-variant/20 shadow-ambient">
            <div className="relative">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  isScanning
                    ? 'bg-primary'
                    : isSuccess
                    ? 'bg-tertiary-container'
                    : isFailed
                    ? 'bg-error'
                    : 'bg-outline'
                }`}
              />
              {isScanning && (
                <div className="absolute inset-0 bg-primary rounded-full blur-[2px] opacity-50" />
              )}
            </div>
            <span
              className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest ${
                isScanning
                  ? 'text-primary'
                  : isSuccess
                  ? 'text-tertiary-container'
                  : isFailed
                  ? 'text-error'
                  : 'text-outline'
              }`}
            >
              {isScanning
                ? 'Scanning...'
                : isSuccess
                ? 'Verified ✓'
                : isFailed
                ? 'Failed'
                : 'Ready'}
            </span>
          </div>

          {/* SUCCESS overlay */}
          {isSuccess && (
            <div className="absolute inset-0 bg-tertiary-container/20 flex items-center justify-center rounded-[1.25rem]">
              <span className="material-symbols-outlined fill text-tertiary-container animate-scale-in" style={{ fontSize: '64px' }}>
                verified
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
