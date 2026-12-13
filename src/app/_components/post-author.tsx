import type { Post } from '@/api/posts'
import { Avatar } from '@/components/ui/avatar'
import styles from './post-author.module.scss'

export function PostAuthor({ post, authorName }: { post: Post; authorName?: string }) {
  return (
    <span className={styles.author}>
      <Avatar seed={`user-${post.userId}`} size={32} />
      <span>
        {authorName || `Автор ${post.userId}`}{' '}
        <span className={styles.number}>· Пост №{String(post.id).padStart(2, '0')}</span>
      </span>
    </span>
  )
}
