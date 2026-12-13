import { request } from './request'

interface User {
  id: number
  name: string
}

export async function getAuthorNames() {
  const users = await request<User[]>('/users', {
    cache: 'force-cache',
    next: { revalidate: 3600 },
  }).catch(() => [])

  return new Map(users.map(({ id, name }) => [id, name]))
}
