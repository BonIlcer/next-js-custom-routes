'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { skipToken, useQuery, useQueryClient } from '@tanstack/react-query'
import { useMotionAllowed } from '@/components/effects/use-motion-allowed'
import { Avatar } from '@/components/ui/avatar'
import { addedCommentsKey } from '@/app/_providers/feed-query-provider'
import type { Comment } from '@/api/comments'
import { postUrl } from '@/routes'
import styles from './discussion.module.scss'
import { AddComment } from './add-comment'

const panel = {
  closed: { height: 0, opacity: 0 },
  open: { height: 'auto', opacity: 1 },
}

export function Discussion({ postId, initial }: { postId: number; initial: Comment[] }) {
  const router = useRouter()
  const enabled = useMotionAllowed()
  const [closing, setClosing] = useState(false)
  const [freshKey, setFreshKey] = useState<string>()
  const client = useQueryClient()
  const queryKey = [...addedCommentsKey, postId]
  const { data: added = [] } = useQuery<Comment[]>({ queryKey, queryFn: skipToken })

  const comments = [
    ...added.map((comment, index) => ({ key: `local-${added.length - index}`, comment })),
    ...initial.map((comment) => ({ key: `api-${comment.id}`, comment })),
  ]

  function handleCommentCreated(comment: Comment) {
    const updated = client.setQueryData<Comment[]>(queryKey, (current = []) => [
      comment,
      ...current,
    ])
    if (updated) setFreshKey(`local-${updated.length}`)
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig transition={{ duration: enabled ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}>
        <section>
          <div className={styles.heading}>
            <h2>Комментарии</h2>
            <Link
              href={postUrl(postId)}
              replace
              scroll={false}
              onNavigate={(event) => {
                if (!enabled) return
                event.preventDefault()
                setClosing(true)
              }}
            >
              Скрыть комментарии
            </Link>
          </div>
          <m.div
            className={styles.panel}
            variants={panel}
            initial={enabled ? 'closed' : false}
            animate={closing ? 'closed' : 'open'}
            inert={closing}
            onAnimationComplete={(state) => {
              if (state === 'closed') router.replace(postUrl(postId), { scroll: false })
            }}
          >
            <AddComment postId={postId} onCreated={handleCommentCreated} />
            {comments.length === 0 && <p>Комментариев пока нет.</p>}
            <ol className={styles.comments}>
              {comments.map(({ key, comment }) => (
                <m.li
                  key={key}
                  initial={enabled && key === freshKey ? { height: 0, opacity: 0, y: -8 } : false}
                  animate={{ height: 'auto', opacity: 1, y: 0 }}
                >
                  <div className={styles.comment}>
                    {key === freshKey && enabled && (
                      <m.div
                        aria-hidden="true"
                        className={styles.highlight}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 1.35, ease: 'easeOut' }}
                      />
                    )}
                    <div className={styles.author}>
                      <Avatar seed={comment.email} size={40} />
                      <div>
                        <h3>{comment.name}</h3>
                        <small>{comment.email}</small>
                      </div>
                    </div>
                    <p>{comment.body}</p>
                  </div>
                </m.li>
              ))}
            </ol>
          </m.div>
        </section>
      </MotionConfig>
    </LazyMotion>
  )
}
