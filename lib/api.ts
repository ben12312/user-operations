import { Post, Todo, User } from './types'
const BASE_URL = process.env.BASE_URL

async function fetcher<T> (endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    next: { revalidate: 60 }
  })
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}`)
  }
  return response.json()
}
export async function getUsers () {
  return fetcher<User[]>('/users')
}
export async function getUser (id: string) {
  return fetcher<User>(`/users/${id}`)
}
export async function getPosts () {
  return fetcher<Post[]>('/posts')
}
export async function getTodos () {
  return fetcher<Todo[]>('/todos')
}
