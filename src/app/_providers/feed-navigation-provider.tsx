'use client'

import { usePathname } from 'next/navigation'
import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { commentsUrl, postUrl } from '@/routes'

type FeedNavigation = {
  openPostFromFeed: (postId: number) => void
  canReturnToFeed: boolean
}

const FeedNavigationContext = createContext<FeedNavigation | null>(null)

export function useFeedNavigation() {
  const navigation = useContext(FeedNavigationContext)
  if (!navigation) throw new Error('FeedNavigationProvider is required')

  return navigation
}

export function FeedNavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [postId, setPostId] = useState<number | null>(null)
  const canReturnToFeed =
    postId !== null && (pathname === postUrl(postId) || pathname === commentsUrl(postId))

  useLayoutEffect(() => {
    // Restore the origin of this history entry after reload or browser navigation.
    const restoreEntry = () => setPostId(history.state?.feedPostId ?? null)
    restoreEntry()
    window.addEventListener('popstate', restoreEntry)
    return () => window.removeEventListener('popstate', restoreEntry)
  }, [])

  useLayoutEffect(() => {
    if (canReturnToFeed && history.state?.feedPostId !== postId) {
      history.replaceState({ ...history.state, feedPostId: postId }, '')
    }
  }, [pathname, postId, canReturnToFeed])

  return (
    <FeedNavigationContext.Provider value={{ openPostFromFeed: setPostId, canReturnToFeed }}>
      {children}
    </FeedNavigationContext.Provider>
  )
}
