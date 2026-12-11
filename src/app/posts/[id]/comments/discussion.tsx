'use client'

import { skipToken, useQuery, useQueryClient } from '@tanstack/react-query'
import { addedCommentsKey } from '@/app/_providers/feed-query-provider'
import type { Comment } from '@/api/comments'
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
      <ol>
        {comments.map(({ key, comment }) => (
          <li key={key}>
            <h2>{comment.name}</h2>
            <p>{comment.email}</p>
            <p style={{ whiteSpace: 'pre-line' }}>{comment.body}</p>
          </li>
        ))}
      </ol>
    </>
  )
}
