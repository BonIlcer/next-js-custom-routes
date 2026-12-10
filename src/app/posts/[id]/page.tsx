import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/api/posts';
import { commentsUrl } from '@/routes';

export default async function PostPage({ params }: PageProps<'/posts/[id]'>) {
  const post = await getPost((await params).id);
  if (!post) notFound();
  return (
    <>
      <Link href="/">Все посты</Link>
      <article>
        <h1>{post.title}</h1>
        <p style={{ whiteSpace: 'pre-line' }}>{post.body}</p>
      </article>
      <Link href={commentsUrl(post.id)}>Комментарии</Link>
    </>
  );
}
