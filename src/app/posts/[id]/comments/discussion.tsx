'use client'

import { Avatar } from '@/components/ui/avatar'
import { skipToken, useQuery, useQueryClient } from '@tanstack/react-query'
import { addedCommentsKey } from '@/app/_providers/feed-query-provider'
import type { Comment } from '@/api/comments'
import styles from './discussion.module.scss'
import { AddComment } from './add-comment'

export function Discussion({ postId, initial }: { postId: number; initial: Comment[] }) {
  const client = useQueryClient()
  const queryKey = [...addedCommentsKey, postId]
  const { data: added = [] } = useQuery<Comment[]>({ queryKey, queryFn: skipToken })

  const comments = [
    ...added.map((comment, index) => ({ key: `local-${added.length - index}`, comment })),
    ...initial.map((comment) => ({ key: `api-${comment.id}`, comment })),
  ]

  function handleCommentCreated(comment: Comment) {
    client.setQueryData<Comment[]>(queryKey, (current = []) => [comment, ...current])
  }

  return (
    <>
      <AddComment postId={postId} onCreated={handleCommentCreated} />
      {comments.length === 0 && <p>Комментариев пока нет.</p>}
      <ol className={styles.comments}>
        {comments.map(({ key, comment }) => (
          <li key={key}>
            <div className={styles.author}>
              <Avatar seed={comment.email} size={40} />
              <div>
                <h3>{comment.name}</h3>
                <small>{comment.email}</small>
              </div>
            </div>
            <p>{comment.body}</p>
          </li>
        ))}
      </ol>
    </>
  )
}
