'use client'

import React from 'react'
import Avatar from '@/components/ui/Avatar'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { users } from '@/lib/mockData'
import SponsoredTag from './SponsoredTag'

interface PostCardProps {
  post: {
    id: string
    userId: string
    content: string
    likes: number
    comments: number
    shares: number
    timeAgo: string
    sponsored: boolean
  }
}

export default function PostCard({ post }: PostCardProps) {
  const user = users.find((u) => u.id === post.userId)
  if (!user) return null

  return (
    <Card interactive padding="md" className="relative">
      {post.sponsored && <SponsoredTag />}
      
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <Avatar name={user.name} size="md" showBadge={user.verified} />
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-headline font-bold text-on-surface text-sm">{user.name}</span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <Badge variant="role">{user.role}</Badge>
            <span className="text-xs text-on-surface-variant">{post.timeAgo}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <p className="text-on-surface text-sm leading-relaxed mb-4">{post.content}</p>

      {/* Engagement Row */}
      <div className="flex items-center gap-6 pt-3">
        <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors group">
          <span className="material-symbols-outlined group-hover:fill" style={{ fontSize: '20px' }}>
            thumb_up
          </span>
          <span className="text-xs font-mono font-medium">{post.likes}</span>
        </button>
        <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
            chat_bubble
          </span>
          <span className="text-xs font-mono font-medium">{post.comments}</span>
        </button>
        <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
            share
          </span>
          <span className="text-xs font-mono font-medium">{post.shares}</span>
        </button>
        <button className="ml-auto text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
            bookmark
          </span>
        </button>
      </div>
    </Card>
  )
}
