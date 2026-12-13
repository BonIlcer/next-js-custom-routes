import { PostAuthor } from './post-author'
import type { Post } from '@/api/posts'
import { Card } from '@/components/ui/card'
import { Icon } from '@/components/ui/icons'
import { PostLink } from './post-link'
import styles from './post-card.module.scss'
export function PostCard({ post }: { post: Post }) {
  return (
    <Card className={styles.post}>
      <div className={styles.meta}>
        <PostAuthor post={post} />
        <Icon name="open" />
      </div>
      <h2>
        <PostLink postId={post.id}>{post.title}</PostLink>
      </h2>
      <p>{post.body.length > 120 ? post.body.slice(0, 120).trimEnd() + '…' : post.body}</p>
    </Card>
  )
}
