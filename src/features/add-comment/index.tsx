'use client';

import { type FormEvent, useState } from 'react';
import { createComment, type Comment } from '@/entities/comment';

export function AddComment({
  postId,
  onCreated,
}: {
  postId: number;
  onCreated: (comment: Comment) => void;
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const body = String(data.get('body') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    if (!name || !body) {
      setMessage('Введите имя и текст комментария.');
      return;
    }
    setPending(true);
    setMessage('');
    try {
      const comment = await createComment({ postId, name, email, body });
      onCreated(comment);
      form.reset();
      setMessage('Комментарий добавлен.');
    } catch {
      setMessage('Не удалось отправить комментарий. Попробуйте ещё раз.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <fieldset disabled={pending}>
        <legend>Добавить комментарий</legend>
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
        <p>
          <label>
            Текст <textarea name="body" required />
          </label>
        </p>
        <button type="submit">{pending ? 'Отправка…' : 'Отправить'}</button>
      </fieldset>
      <p role="status">{message}</p>
    </form>
  );
}
