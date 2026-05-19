import Link from 'next/link'

export default function HomePage() {
  return (
    <main className='min-h-screen flex items-center justify-center px-4'>
      <div className='text-center'>
        <h1 className='text-5xl font-bold mb-4'>
          User Operations Workspace
        </h1>
        <p className='text-gray-500 mb-8'>User Management Dashboard with Posts and Todos
        </p>
        <Link
          href='/users'
          className='bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition'
        >
          Open Users Workspace
        </Link>
      </div>
    </main>
  )
}
