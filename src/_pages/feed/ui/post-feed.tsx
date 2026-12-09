'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getPosts, PAGE_SIZE, type Post } from '@/entities/post';
import { postUrl } from '@/shared/config/routes';

export function PostFeed({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  const [hasMore, setHasMore] = useState(initial.length === PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function loadMore() {
    setLoading(true);
    setFailed(false);
    try {
      const next = await getPosts(posts.length);
      setPosts([...posts, ...next]);
      setHasMore(next.length === PAGE_SIZE);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {posts.length === 0 && <p>Постов пока нет.</p>}
      <ol>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>
              <Link href={postUrl(post.id)}>{post.title}</Link>
            </h2>
            <p>{post.body.length > 120 ? post.body.slice(0, 120).trimEnd() + '…' : post.body}</p>
          </li>
        ))}
      </ol>
      {failed && <p role="alert">Не удалось загрузить посты. Попробуйте ещё раз.</p>}
      {hasMore && (
        <button disabled={loading} onClick={loadMore}>
          {loading ? 'Загрузка…' : 'Show More'}
        </button>
      )}
    </>
  );
}
