import type { Post } from '@/api/posts'
import { SpotlightCard } from '@/components/effects/spotlight/spotlight-card'
import { Icon } from '@/components/ui/icons'
import { PostAuthor } from './post-author'
import { PostLink } from './post-link'
import styles from './post-card.module.scss'

export function PostCard({ post }: { post: Post }) {
  return (
    <SpotlightCard className={styles.post}>
      <div className={styles.meta}>
        <PostAuthor post={post} />
        <Icon name="open" />
      </div>
      <h2>
        <PostLink postId={post.id}>{post.title}</PostLink>
      </h2>
      <p>{post.body.length > 120 ? post.body.slice(0, 120).trimEnd() + '…' : post.body}</p>
    </SpotlightCard>
  )
}
