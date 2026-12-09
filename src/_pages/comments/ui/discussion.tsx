'use client';

import { useState } from 'react';
import type { Comment } from '@/entities/comment';
import { AddComment } from '@/features/add-comment';

export function Discussion({ postId, initial }: { postId: number; initial: Comment[] }) {
  const [comments, setComments] = useState(() =>
    initial.map((comment) => ({ key: `api-${comment.id}`, comment })),
  );
  function prepend(comment: Comment) {
    setComments((current) => [{ key: `local-${current.length}`, comment }, ...current]);
  }
  return (
    <>
      <AddComment postId={postId} onCreated={prepend} />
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
  );
}
