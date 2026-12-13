import { PostAuthor } from '../../_components/post-author'
import styles from './post.module.scss'
import { notFound } from 'next/navigation'
import { getPost } from '@/api/posts'
import { BackToFeedLink } from '../../_components/back-to-feed-link'

export default async function PostLayout({ children, params }: LayoutProps<'/posts/[id]'>) {
  const post = await getPost((await params).id)
  if (!post) notFound()

  return (
    <div className={styles.reading}>
      <BackToFeedLink />
      <article>
        <PostAuthor post={post} />
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>
      {children}
    </div>
  )
}
