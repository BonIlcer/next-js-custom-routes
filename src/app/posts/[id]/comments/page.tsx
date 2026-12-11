import Link from 'next/link'
import { getComments } from '@/api/comments'
import { postUrl } from '@/routes'
import { Discussion } from './discussion'

export default async function CommentsPage({ params }: PageProps<'/posts/[id]/comments'>) {
  const postId = Number((await params).id)

  return (
    <section>
      <Link href={postUrl(postId)} replace scroll={false}>
        Скрыть комментарии
      </Link>
      <h2>Комментарии</h2>
      <Discussion postId={postId} initial={await getComments(postId)} />
    </section>
  )
}
