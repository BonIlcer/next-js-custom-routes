import { Icon } from '@/components/ui/icons'
import Link from 'next/link'
import { commentsUrl } from '@/routes'

export default async function PostPage({ params }: PageProps<'/posts/[id]'>) {
  const postId = Number((await params).id)
  return (
    <Link href={commentsUrl(postId)} replace scroll={false}>
      <Icon name="message" />
      Комментарии
    </Link>
  )
}
