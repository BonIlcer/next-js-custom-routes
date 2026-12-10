import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost } from '@/api/posts'

export default async function PostLayout({ children, params }: LayoutProps<'/posts/[id]'>) {
  const post = await getPost((await params).id)
  if (!post) notFound()

  return (
    <>
      <Link href="/">Все посты</Link>
      <article>
        <h1>{post.title}</h1>
        <p style={{ whiteSpace: 'pre-line' }}>{post.body}</p>
      </article>
      {children}
    </>
  )
}
