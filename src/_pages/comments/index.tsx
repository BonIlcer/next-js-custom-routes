import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/entities/post';
import { getComments } from '@/entities/comment';
import { postUrl } from '@/shared/config/routes';
import { Discussion } from './ui/discussion';

export async function CommentsPage({ params }: PageProps<'/posts/[id]/comments'>) {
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
