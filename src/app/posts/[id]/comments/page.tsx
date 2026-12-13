import { getComments } from '@/api/comments'
import { Discussion } from './discussion'

export default async function CommentsPage({ params }: PageProps<'/posts/[id]/comments'>) {
  const postId = Number((await params).id)
  return <Discussion postId={postId} initial={await getComments(postId)} />
}
