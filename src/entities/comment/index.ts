import { request } from '@/shared/api';

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

export function getComments(postId: number) {
  return request<Comment[]>(`/posts/${postId}/comments`);
}

export function createComment(comment: Omit<Comment, 'id'>) {
  return request<Comment>(`/posts/${comment.postId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(comment),
  });
}
