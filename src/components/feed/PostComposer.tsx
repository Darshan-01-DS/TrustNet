'use client'

import React from 'react'
import Card from '@/components/ui/Card'
import Avatar from '@/components/ui/Avatar'

export default function PostComposer() {
  return (
    <Card padding="md">
      <div className="flex items-center gap-3">
        <Avatar name="Arjun Sharma" size="md" showBadge={true} />
        <div className="flex-1 bg-surface-container-low rounded-xl px-4 py-3 text-sm text-outline cursor-pointer hover:bg-surface-container transition-colors">
          Share an update with the TrustNet community...
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>image</span>
          Photo
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
          <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>article</span>
          Article
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
          <span className="material-symbols-outlined text-tertiary-container" style={{ fontSize: '20px' }}>event</span>
          Event
        </button>
      </div>
    </Card>
  )
}
