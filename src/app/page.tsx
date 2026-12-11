import { getPosts } from '@/api/posts'
import { PostFeed } from './_components/post-feed'

export default async function FeedPage() {
  return (
    <>
      <h1>Лента постов</h1>
      <PostFeed initial={await getPosts(0)} />
    </>
  )
}
