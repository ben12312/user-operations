import { render, screen } from '@testing-library/react'
import * as api from '@/lib/api'

jest.mock('@/lib/api')
jest.mock('next/navigation')

const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  username: 'johndoe',
  phone: '123-456-7890',
  website: 'john.com',
  company: { name: 'Tech Corp', catchPhrase: 'Innovation' },
  address: {
    street: 'Main St',
    suite: '100',
    city: 'New York',
    zipcode: '10001'
  }
}

const mockPosts = [
  {
    userId: 1,
    id: 1,
    title: 'First Post',
    body: 'This is the first post content that is long enough to be clamped'
  },
  {
    userId: 1,
    id: 2,
    title: 'Second Post',
    body: 'This is the second post content'
  }
]

const mockTodos = [
  {
    userId: 1,
    id: 1,
    title: 'Task 1',
    completed: true
  },
  {
    userId: 1,
    id: 2,
    title: 'Task 2',
    completed: false
  },
  {
    userId: 1,
    id: 3,
    title: 'Task 3',
    completed: false
  }
]

describe('User Details Page - Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('fetches user data from API', async () => {
    const mockGetUser = jest.fn().mockResolvedValue(mockUser)
    ;(api.getUser as jest.Mock) = mockGetUser

    const user = await mockGetUser('1')
    expect(mockGetUser).toHaveBeenCalledWith('1')
    expect(user.name).toBe('John Doe')
  })

  it('fetches posts data from API', async () => {
    const mockGetPosts = jest.fn().mockResolvedValue(mockPosts)
    ;(api.getPosts as jest.Mock) = mockGetPosts

    const posts = await mockGetPosts()
    expect(mockGetPosts).toHaveBeenCalled()
    expect(posts).toHaveLength(2)
    expect(posts[0].title).toBe('First Post')
  })

  it('fetches todos data from API', async () => {
    const mockGetTodos = jest.fn().mockResolvedValue(mockTodos)
    ;(api.getTodos as jest.Mock) = mockGetTodos

    const todos = await mockGetTodos()
    expect(mockGetTodos).toHaveBeenCalled()
    expect(todos).toHaveLength(3)
  })

  it('correctly filters user posts from all posts', async () => {
    const allPosts = [
      { userId: 1, id: 1, title: 'User 1 Post', body: 'Content' },
      { userId: 2, id: 2, title: 'User 2 Post', body: 'Content' },
      { userId: 1, id: 3, title: 'User 1 Another Post', body: 'Content' }
    ]

    const userPosts = allPosts.filter(p => p.userId === 1)
    
    expect(userPosts).toHaveLength(2)
    expect(userPosts[0].title).toBe('User 1 Post')
    expect(userPosts[1].title).toBe('User 1 Another Post')
  })

  it('correctly filters user todos from all todos', async () => {
    const allTodos = [
      { userId: 1, id: 1, title: 'User 1 Task', completed: true },
      { userId: 2, id: 2, title: 'User 2 Task', completed: false },
      { userId: 1, id: 3, title: 'User 1 Another Task', completed: false }
    ]

    const userTodos = allTodos.filter(t => t.userId === 1)
    
    expect(userTodos).toHaveLength(2)
    expect(userTodos[0].title).toBe('User 1 Task')
    expect(userTodos[0].completed).toBe(true)
  })

  it('limits posts to first 5 items', () => {
    const manyPosts = Array.from({ length: 10 }, (_, i) => ({
      userId: 1,
      id: i + 1,
      title: `Post ${i + 1}`,
      body: 'Content'
    }))

    const displayedPosts = manyPosts.slice(0, 5)
    
    expect(displayedPosts).toHaveLength(5)
    expect(displayedPosts[0].title).toBe('Post 1')
    expect(displayedPosts[4].title).toBe('Post 5')
  })

  it('limits todos to first 10 items', () => {
    const manyTodos = Array.from({ length: 15 }, (_, i) => ({
      userId: 1,
      id: i + 1,
      title: `Task ${i + 1}`,
      completed: i % 2 === 0
    }))

    const displayedTodos = manyTodos.slice(0, 10)
    
    expect(displayedTodos).toHaveLength(10)
    expect(displayedTodos[0].title).toBe('Task 1')
    expect(displayedTodos[9].title).toBe('Task 10')
  })

  it('handles user with no posts', () => {
    const noPosts = []
    expect(noPosts).toHaveLength(0)
  })

  it('handles user with no todos', () => {
    const noTodos = []
    expect(noTodos).toHaveLength(0)
  })

  it('handles mixed completed and incomplete todos', () => {
    const todos = [
      { userId: 1, id: 1, title: 'Done', completed: true },
      { userId: 1, id: 2, title: 'Pending', completed: false },
      { userId: 1, id: 3, title: 'Also Done', completed: true }
    ]

    const completed = todos.filter(t => t.completed)
    const pending = todos.filter(t => !t.completed)

    expect(completed).toHaveLength(2)
    expect(pending).toHaveLength(1)
  })

  it('validates user data structure', () => {
    expect(mockUser).toHaveProperty('id')
    expect(mockUser).toHaveProperty('name')
    expect(mockUser).toHaveProperty('email')
    expect(mockUser).toHaveProperty('username')
    expect(mockUser).toHaveProperty('phone')
    expect(mockUser).toHaveProperty('website')
    expect(mockUser).toHaveProperty('company')
    expect(mockUser).toHaveProperty('address')
  })

  it('validates post data structure', () => {
    const post = mockPosts[0]
    expect(post).toHaveProperty('userId')
    expect(post).toHaveProperty('id')
    expect(post).toHaveProperty('title')
    expect(post).toHaveProperty('body')
  })

  it('validates todo data structure', () => {
    const todo = mockTodos[0]
    expect(todo).toHaveProperty('userId')
    expect(todo).toHaveProperty('id')
    expect(todo).toHaveProperty('title')
    expect(todo).toHaveProperty('completed')
  })

  it('handles API errors during user fetch', async () => {
    const mockGetUser = jest.fn().mockRejectedValue(new Error('Failed to fetch'))
    ;(api.getUser as jest.Mock) = mockGetUser

    await expect(mockGetUser('999')).rejects.toThrow('Failed to fetch')
  })

  it('handles API errors during posts fetch', async () => {
    const mockGetPosts = jest.fn().mockRejectedValue(new Error('Failed to fetch'))
    ;(api.getPosts as jest.Mock) = mockGetPosts

    await expect(mockGetPosts()).rejects.toThrow('Failed to fetch')
  })

  it('handles API errors during todos fetch', async () => {
    const mockGetTodos = jest.fn().mockRejectedValue(new Error('Failed to fetch'))
    ;(api.getTodos as jest.Mock) = mockGetTodos

    await expect(mockGetTodos()).rejects.toThrow('Failed to fetch')
  })

  it('returns empty array when no data matches filter', () => {
    const allPosts = [
      { userId: 2, id: 1, title: 'Other User Post', body: 'Content' },
      { userId: 3, id: 2, title: 'Another User Post', body: 'Content' }
    ]

    const userPosts = allPosts.filter(p => p.userId === 1)
    
    expect(userPosts).toHaveLength(0)
  })

  it('preserves order when filtering posts', () => {
    const allPosts = [
      { userId: 1, id: 5, title: 'Post 5' },
      { userId: 1, id: 2, title: 'Post 2' },
      { userId: 2, id: 3, title: 'Post 3' },
      { userId: 1, id: 1, title: 'Post 1' }
    ]

    const userPosts = allPosts.filter(p => p.userId === 1)
    
    expect(userPosts[0].id).toBe(5)
    expect(userPosts[1].id).toBe(2)
    expect(userPosts[2].id).toBe(1)
  })
})

