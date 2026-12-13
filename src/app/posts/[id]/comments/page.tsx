import styles from './discussion.module.scss'
import Link from 'next/link'
import { getComments } from '@/api/comments'
import { postUrl } from '@/routes'
import { Discussion } from './discussion'

export default async function CommentsPage({ params }: PageProps<'/posts/[id]/comments'>) {
  const postId = Number((await params).id)

  return (
    <section>
      <div className={styles.heading}>
        <h2>Комментарии</h2>
        <Link href={postUrl(postId)} replace scroll={false}>
          Скрыть комментарии
        </Link>
      </div>
      <Discussion postId={postId} initial={await getComments(postId)} />
    </section>
  )
}
