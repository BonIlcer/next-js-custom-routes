'use client'

import { useState } from 'react'
import { LazyMotion, domMin } from 'motion/react'
import { useInfiniteQuery, useIsRestoring } from '@tanstack/react-query'
import { feedKey } from '../_providers/feed-query-provider'
import { PostCard } from './post-card'
import { Button } from '@/components/ui/button'
import styles from './post-feed.module.scss'
import { getPosts, PAGE_SIZE, type Post } from '@/api/posts'

export function PostFeed({ initial, authors }: { initial: Post[]; authors: Map<number, string> }) {
  const restoring = useIsRestoring()
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isFetchNextPageError } =
    useInfiniteQuery({
      queryKey: feedKey,
      queryFn: ({ pageParam }) => getPosts(pageParam),
      initialPageParam: 0,
      initialData: { pages: [initial], pageParams: [0] },
      // Prefer hydrated pages over the single page supplied by the server.
      initialDataUpdatedAt: 0,
      getNextPageParam: (lastPage, _pages, offset) =>
        lastPage.length === PAGE_SIZE ? offset + PAGE_SIZE : undefined,
    })
  const posts = data.pages.flat()
  const [animateFrom, setAnimateFrom] = useState<number | null>(null)

  function showMore() {
    setAnimateFrom(posts.length)
    fetchNextPage()
  }

  return (
    <>
      {posts.length === 0 && <p>Постов пока нет.</p>}
      <LazyMotion features={domMin}>
        <ol className={styles.grid}>
          {posts.map((post, index) => (
            <li
              key={post.id}
              className={animateFrom !== null && index >= animateFrom ? styles.enter : undefined}
            >
              <PostCard post={post} authorName={authors.get(post.userId)} />
            </li>
          ))}
        </ol>
      </LazyMotion>
      {isFetchNextPageError && <p role="alert">Не удалось загрузить посты. Попробуйте ещё раз.</p>}
      {hasNextPage && (
        <Button
          className={styles.more}
          size="lg"
          glow
          loading={isFetchingNextPage}
          disabled={restoring}
          onClick={showMore}
        >
          {isFetchingNextPage ? 'Загрузка…' : 'Show More'}
        </Button>
      )}
    </>
  )
}
