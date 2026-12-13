import type { Post } from '@/api/posts'
import { Avatar } from '@/components/ui/avatar'
import styles from './post-author.module.scss'

export function PostAuthor({ post }: { post: Post }) {
  return (
    <span className={styles.author}>
      <Avatar seed={`user-${post.userId}`} size={32} />
      Автор {post.userId}
      <span>· Пост №{String(post.id).padStart(2, '0')}</span>
    </span>
  )
}
