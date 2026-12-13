import { PostAuthor } from '../../_components/post-author'
import styles from './post.module.scss'
import { notFound } from 'next/navigation'
import { getPost } from '@/api/posts'
import { getAuthorNames } from '@/api/users'
import { BackToFeedLink } from '../../_components/back-to-feed-link'

export default async function PostLayout({ children, params }: LayoutProps<'/posts/[id]'>) {
  const { id } = await params
  const [post, authors] = await Promise.all([getPost(id), getAuthorNames()])
  if (!post) notFound()

  return (
    <div className={styles.reading}>
      <BackToFeedLink />
      <article>
        <PostAuthor post={post} authorName={authors.get(post.userId)} />
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>
      {children}
    </div>
  )
}
