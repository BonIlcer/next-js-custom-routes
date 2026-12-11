'use client'

import { useState, type ReactNode } from 'react'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'

export const feedKey = ['posts', 'feed'] as const
export const addedCommentsKey = ['comments', 'added'] as const
export const commentAuthorKey = ['comments', 'author'] as const
const cacheLifetime = 24 * 60 * 60 * 1000

export function FeedQueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => {
    const queryClient = new QueryClient()
    const persistedDefaults = {
      staleTime: Infinity,
      gcTime: cacheLifetime,
      meta: { persist: true },
    }
    queryClient.setQueryDefaults(feedKey, persistedDefaults)
    queryClient.setQueryDefaults(addedCommentsKey, persistedDefaults)
    queryClient.setQueryDefaults(commentAuthorKey, persistedDefaults)
    return queryClient
  })

  const [persister] = useState(() => {
    let storage: Storage | undefined
    try {
      if (typeof window !== 'undefined') storage = window.sessionStorage
    } catch {
      // Browsers that block storage can still use the in-memory cache.
    }
    return createAsyncStoragePersister({ storage, key: 'post-feed:v2', throttleTime: 0 })
  })

  return (
    <PersistQueryClientProvider
      client={client}
      persistOptions={{
        persister,
        maxAge: cacheLifetime,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => query.meta?.persist === true && !!query.state.data,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  )
}
