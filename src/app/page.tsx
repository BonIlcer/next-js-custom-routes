import { Masthead } from '@/components/ui/masthead'
import { getPosts } from '@/api/posts'
import { getAuthorNames } from '@/api/users'
import { PostFeed } from './_components/post-feed'

export default async function FeedPage() {
  const [posts, authors] = await Promise.all([getPosts(0), getAuthorNames()])

  return (
    <>
      <Masthead label="Сообщество">Лента постов</Masthead>
      <PostFeed initial={posts} authors={authors} />
    </>
  )
}
