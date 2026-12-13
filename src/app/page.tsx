import { Masthead } from '@/components/ui/masthead'
import { getPosts } from '@/api/posts'
import { PostFeed } from './_components/post-feed'

export default async function FeedPage() {
  return (
    <>
      <Masthead label="Сообщество">Лента постов</Masthead>
      <PostFeed initial={await getPosts(0)} />
    </>
  )
}
