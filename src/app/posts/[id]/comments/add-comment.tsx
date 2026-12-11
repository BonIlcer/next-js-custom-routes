'use client'

import { type FormEvent, useState } from 'react'
import { skipToken, useIsRestoring, useQuery, useQueryClient } from '@tanstack/react-query'
import { commentAuthorKey } from '@/app/_providers/feed-query-provider'
import { createComment, type Comment } from '@/api/comments'
import styles from './add-comment.module.scss'

type Author = Pick<Comment, 'name' | 'email'>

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
    <form className={styles.form} onSubmit={author ? submit : saveAuthor}>
      <fieldset disabled={pending}>
        <legend>Добавить комментарий</legend>
        {author ? (
          <>
            <p className={styles.author}>
              <span>
                Вы вошли как <strong>{author.name}</strong>
                <small>{author.email}</small>
              </span>
              <button className={styles.logout} type="button" onClick={logout}>
                Выйти
              </button>
            </p>
            <p>
              <label>
                Текст <textarea name="body" rows={4} required />
              </label>
            </p>
            <button type="submit">{pending ? 'Отправка…' : 'Отправить'}</button>
          </>
        ) : (
          <>
            <p>
              <label>
                Имя <input name="name" autoComplete="name" required />
              </label>
            </p>
            <p>
              <label>
                Email <input name="email" type="email" autoComplete="email" required />
              </label>
            </p>
            <button type="submit">Сохранить</button>
          </>
        )}
      </fieldset>
      <p role="status">{message}</p>
    </form>
  )
}
