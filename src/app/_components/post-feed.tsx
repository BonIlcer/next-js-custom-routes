'use client'

import { useInfiniteQuery, useIsRestoring } from '@tanstack/react-query'
import { feedKey } from '../_providers/feed-query-provider'
import { PostLink } from './post-link'
import { getPosts, PAGE_SIZE, type Post } from '@/api/posts'

export function PostFeed({ initial }: { initial: Post[] }) {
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

  return (
    <>
      {posts.length === 0 && <p>Постов пока нет.</p>}
      <ol>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>
              <PostLink postId={post.id}>{post.title}</PostLink>
            </h2>
            <p>{post.body.length > 120 ? post.body.slice(0, 120).trimEnd() + '…' : post.body}</p>
          </li>
        ))}
      </ol>
      {isFetchNextPageError && <p role="alert">Не удалось загрузить посты. Попробуйте ещё раз.</p>}
      {hasNextPage && (
        <button disabled={restoring || isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? 'Загрузка…' : 'Show More'}
        </button>
      )}
    </>
  )
}
