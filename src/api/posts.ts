import { ApiError, request } from './request'

export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

export const PAGE_SIZE = 12

export function getPosts(offset: number) {
  return request<Post[]>(`/posts?_start=${offset}&_limit=${PAGE_SIZE}`)
}

export async function getPost(id: string) {
  if (!/^[1-9][0-9]*$/.test(id)) return null
  try {
    return await request<Post>(`/posts/${id}`)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}
