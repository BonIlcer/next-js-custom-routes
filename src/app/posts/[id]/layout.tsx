import { notFound } from 'next/navigation'
import { getPost } from '@/api/posts'
import { BackToFeedLink } from '../../_components/back-to-feed-link'

export default async function PostLayout({ children, params }: LayoutProps<'/posts/[id]'>) {
  const post = await getPost((await params).id)
  if (!post) notFound()

  return (
    <>
      <BackToFeedLink />
      <article>
        <h1>{post.title}</h1>
        <p style={{ whiteSpace: 'pre-line' }}>{post.body}</p>
      </article>
      {children}
    </>
  )
}
