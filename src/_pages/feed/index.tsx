import { getPosts } from '@/entities/post';
import { PostFeed } from './ui/post-feed';

export async function FeedPage() {
  return (
    <>
      <h1>Лента постов</h1>
      <PostFeed initial={await getPosts(0)} />
    </>
  );
}
