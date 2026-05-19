import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UserTable from '@/components/users/UserTable'
import { EnrichedUser } from '@/lib/types'

const mockUsers: EnrichedUser[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    username: 'johndoe',
    phone: '0813-1456-7890',
    website: 'john.com',
    company: { name: 'Tech Corp', catchPhrase: 'Innovation' },
    address: {
      street: 'Main St',
      suite: '100',
      city: 'New York',
      zipcode: '10001'
    },
    activity: { totalPosts: 10, completedTodos: 5, pendingTodos: 3 }
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    username: 'janesmith',
    phone: '0813-1456-7891',
    website: 'jane.com',
    company: { name: 'Design Inc', catchPhrase: 'Creative' },
    address: {
      street: 'Oak Ave',
      suite: '200',
      city: 'Boston',
      zipcode: '02101'
    },
    activity: { totalPosts: 8, completedTodos: 8, pendingTodos: 0 }
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    username: 'bobjohnson',
    phone: '0813-1456-7892',
    website: 'bob.com',
    company: { name: 'Finance Ltd', catchPhrase: 'Reliable' },
    address: {
      street: 'Pine Rd',
      suite: '300',
      city: 'Chicago',
      zipcode: '60601'
    },
    activity: { totalPosts: 15, completedTodos: 2, pendingTodos: 10 }
  }
]

describe('UserTable', () => {
  it('renders users with derived activity signals', () => {
    render(<UserTable users={mockUsers} />)
    
    expect(screen.getAllByText('John Doe')).toHaveLength(2) // Desktop + Mobile
    expect(screen.getAllByText('Jane Smith')).toHaveLength(2)
    expect(screen.getAllByText('Bob Johnson')).toHaveLength(2)
    
    expect(screen.getByText('Posts: 10')).toBeInTheDocument()
    expect(screen.getByText('Pending: 3')).toBeInTheDocument()
  })

  it('filters users by search term', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const searchInput = screen.getByPlaceholderText('Search users...')
    await user.type(searchInput, 'John Doe')
    
    expect(screen.getAllByText('John Doe')).toHaveLength(2)
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument()
    expect(screen.queryByText('Bob Johnson')).not.toBeInTheDocument()
  })

  it('filters users by email', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const searchInput = screen.getByPlaceholderText('Search users...')
    
    await user.type(searchInput, 'jane@example.com')
    
    expect(screen.getAllByText('Jane Smith')).toHaveLength(2)
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument()
  })

  it('sorts users by name', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const sortSelect = screen.getByDisplayValue('Sort by Name')
    expect(sortSelect).toBeInTheDocument()
    
    // Users should be sorted by name alphabetically
    const desktopTable = screen.getByRole('table')
    const rows = desktopTable.querySelectorAll('tbody tr')
    
    expect(rows).toHaveLength(3)
    expect(rows[0]).toHaveTextContent('Bob Johnson')
    expect(rows[1]).toHaveTextContent('Jane Smith')
    expect(rows[2]).toHaveTextContent('John Doe')
  })

  it('sorts users by pending todos', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const sortSelect = screen.getByDisplayValue('Sort by Name')
    
    await user.selectOptions(sortSelect, 'pending')
    
    const desktopTable = screen.getByRole('table')
    const rows = desktopTable.querySelectorAll('tbody tr')
    
    expect(rows[0]).toHaveTextContent('Bob Johnson')
    expect(rows[1]).toHaveTextContent('John Doe')
    expect(rows[2]).toHaveTextContent('Jane Smith')
  })

  it('filters users by pending todos only', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const checkboxes = screen.getAllByRole('checkbox')
    const pendingOnlyCheckbox = checkboxes[0]
    
    await user.click(pendingOnlyCheckbox)
    expect(screen.getAllByText('John Doe')).toHaveLength(2)
    expect(screen.getAllByText('Bob Johnson')).toHaveLength(2)
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument()
  })

  it('shows empty state when no users match filter', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const searchInput = screen.getByPlaceholderText('Search users...')
    await user.type(searchInput, 'Nonexistent User')
    
    expect(screen.getByText('No users found.')).toBeInTheDocument()
  })

  it('clears filters correctly', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const searchInput = screen.getByPlaceholderText('Search users...') as HTMLInputElement
    await user.type(searchInput, 'John Doe')
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument()
    
    // Clear by selecting all and deleting
    await user.clear(searchInput)
    
    expect(screen.getAllByText('John Doe')).toHaveLength(2)
    expect(screen.getAllByText('Jane Smith')).toHaveLength(2)
  })

  it('combines search and sort filters', async () => {
    const user = userEvent.setup()
    render(<UserTable users={mockUsers} />)
    
    const searchInput = screen.getByPlaceholderText('Search users...')
    const sortSelect = screen.getByDisplayValue('Sort by Name')
    
    await user.type(searchInput, 'Bob')
    await user.selectOptions(sortSelect, 'pending')
    
    expect(screen.getAllByText('Bob Johnson')).toHaveLength(2)
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument()
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument()
  })

  it('displays all user information in desktop view', () => {
    render(<UserTable users={[mockUsers[0]]} />)
    
    // Check desktop table columns
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Website')).toBeInTheDocument()
    expect(screen.getByText('Posts')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()
    expect(screen.getByText('Pending')).toBeInTheDocument()
    
    // Check data appears (might be in both desktop and mobile)
    expect(screen.getAllByText('john@example.com').length).toBeGreaterThan(0)
    expect(screen.getByText('john.com')).toBeInTheDocument()
    expect(screen.getByText('10')).toBeInTheDocument() // totalPosts
    expect(screen.getByText('5')).toBeInTheDocument() // completedTodos
  })

  it('renders user links pointing to correct detail pages', () => {
    render(<UserTable users={mockUsers} />)
    
    // Find links for each user ID
    const user1Links = screen.getAllByRole('link', { name: /John Doe/ })
    const user2Links = screen.getAllByRole('link', { name: /Jane Smith/ })
    const user3Links = screen.getAllByRole('link', { name: /Bob Johnson/ })
    
    // Each user should have 2 links (desktop and mobile)
    expect(user1Links).toHaveLength(2)
    expect(user2Links).toHaveLength(2)
    expect(user3Links).toHaveLength(2)
    
    // Check href values
    expect(user1Links[0]).toHaveAttribute('href', '/users/1')
    expect(user2Links[0]).toHaveAttribute('href', '/users/2')
    expect(user3Links[0]).toHaveAttribute('href', '/users/3')
  })

  it('handles empty user list', () => {
    render(<UserTable users={[]} />)
    
    expect(screen.getByText('No users found.')).toBeInTheDocument()
  })
})

