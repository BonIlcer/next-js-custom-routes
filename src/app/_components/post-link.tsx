'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { postUrl } from '@/routes'
import { useFeedNavigation } from '../_providers/feed-navigation-provider'

export function PostLink({ postId, children }: { postId: number; children: ReactNode }) {
  const { openPostFromFeed } = useFeedNavigation()

  return (
    <Link href={postUrl(postId)} onNavigate={() => openPostFromFeed(postId)}>
      {children}
    </Link>
  )
}
