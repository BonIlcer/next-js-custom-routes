import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/api/posts';
import { getComments } from '@/api/comments';
import { postUrl } from '@/routes';
import { Discussion } from './discussion';

export default async function CommentsPage({ params }: PageProps<'/posts/[id]/comments'>) {
  const post = await getPost((await params).id);
  if (!post) notFound();
  return (
    <>
      <Link href={postUrl(post.id)}>К посту</Link>
      <h1>Комментарии к «{post.title}»</h1>
      <Discussion key={post.id} postId={post.id} initial={await getComments(post.id)} />
    </>
  );
}
