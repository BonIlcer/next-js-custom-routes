'use client'

import { AnimatePresence, useIsPresent } from 'motion/react'
import * as m from 'motion/react-m'
import { type ReactNode, type FormEvent, useState } from 'react'
import { skipToken, useIsRestoring, useQuery, useQueryClient } from '@tanstack/react-query'
import { commentAuthorKey } from '@/app/_providers/feed-query-provider'
import { createComment, type Comment } from '@/api/comments'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input, Textarea } from '@/components/ui/fields'
import { Card } from '@/components/ui/card'
import styles from './add-comment.module.scss'

type Author = Pick<Comment, 'name' | 'email'>

function FormStep({ children }: { children: ReactNode }) {
  const present = useIsPresent()
  return (
    <m.div
      className={styles.step}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      inert={!present}
    >
      <fieldset disabled={!present}>{children}</fieldset>
    </m.div>
  )
}

export function AddComment({
  postId,
  onCreated,
}: {
  postId: number
  onCreated: (comment: Comment) => void
}) {
  const client = useQueryClient()
  const restoring = useIsRestoring()
  const { data: author } = useQuery<Author | null>({
    queryKey: commentAuthorKey,
    queryFn: skipToken,
  })
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  function saveAuthor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    if (!name || !email) {
      setMessage('Введите имя и почту.')
      return
    }
    setMessage('')
    client.setQueryData<Author>(commentAuthorKey, { name, email })
  }

  function logout() {
    setMessage('')
    client.setQueryData<Author | null>(commentAuthorKey, null)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!author || pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const body = String(data.get('body') ?? '').trim()
    if (!body) {
      setMessage('Введите текст комментария.')
      return
    }
    setPending(true)
    setMessage('')
    try {
      const comment = await createComment({ postId, name: author.name, email: author.email, body })
      onCreated(comment)
      form.reset()
      setMessage('Комментарий добавлен.')
    } catch {
      setMessage('Не удалось отправить комментарий. Попробуйте ещё раз.')
    } finally {
      setPending(false)
    }
  }

  if (restoring) return null

  return (
    <Card className={styles.panel}>
      <form className={styles.form} onSubmit={author ? submit : saveAuthor}>
        <fieldset disabled={pending}>
          <legend>Добавить комментарий</legend>
          <AnimatePresence initial={false}>
            <FormStep key={author ? 'comment' : 'author'}>
              {author ? (
                <>
                  <p className={styles.author}>
                    <Avatar seed={author.email} />
                    <span>
                      Вы вошли как <strong>{author.name}</strong>
                      <small>{author.email}</small>
                    </span>
                    <Button variant="ghost" type="button" onClick={logout}>
                      Выйти
                    </Button>
                  </p>
                  <Textarea
                    aria-label="Комментарий"
                    name="body"
                    rows={4}
                    required
                    placeholder="Напишите комментарий…"
                  />
                  <Button loading={pending} type="submit">
                    {pending ? 'Отправка…' : 'Отправить'}
                  </Button>
                </>
              ) : (
                <>
                  <div className={styles.fields}>
                    <Input label="Имя" name="name" autoComplete="name" required />
                    <Input label="Email" name="email" type="email" autoComplete="email" required />
                  </div>
                  <Button loading={pending} type="submit">
                    Сохранить
                  </Button>
                </>
              )}
            </FormStep>
          </AnimatePresence>
        </fieldset>
        <p role="status">
          <AnimatePresence>
            {message && (
              <m.span
                className={styles.step}
                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                exit={{ height: 0, opacity: 0, marginTop: 0 }}
              >
                {message}
              </m.span>
            )}
          </AnimatePresence>
        </p>
      </form>
    </Card>
  )
}
