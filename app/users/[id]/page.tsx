import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts, getTodos, getUser } from '@/lib/api'
interface Props {
    params: Promise<{ id: string }>
}
export async function generateMetadata({ params }: Props) {
    const { id } = await params
    try {
        const user = await getUser(id)
        return {
            title: `${user.name} | User Details`,
            description: `Details for ${user.name}`
        }
    } catch {
        return { title: 'User Not Found' }
    }
}
export default async function UserDetailsPage({ params }: Props) {
    const { id } = await params
    let user, posts, todos

    try {
        [user, posts, todos] = await Promise.all([
            getUser(id),
            getPosts(),
            getTodos()
        ])
        if (!user?.id) { notFound() }
    } catch {
        throw new Error( 'Unable to fetch user details' )
    }

    const userPosts = posts.filter(p => p.userId === user.id)
    const userTodos = todos.filter(t => t.userId === user.id)

    return (
        <main className='container mx-auto px-4 py-8'>

            <Link
                href='/users'
                className='inline-block mb-6 text-blue-600 hover:underline'
            >

                ← Back to list
            </Link>
            <div className='border rounded-3xl p-6 shadow-sm'>

                <h1 className='text-3xl font-bold mb-6'> {user.name} </h1>
                <div className='grid md:grid-cols-2 gap-6'>

                    <div>

                        <h2 className='font-semibold mb-2'> Personal Info </h2>
                        <div className='space-y-1 text-sm'>

                            <p>Email: {user.email}</p> <p>Username: {user.username}</p>
                            <p>Phone: {user.phone}</p> <p>Website: {user.website}</p>
                        </div>
                    </div>
                    <div>

                        <h2 className='font-semibold mb-2'> Company </h2>
                        <div className='space-y-1 text-sm'>

                            <p>{user.company.name}</p> <p>{user.company.catchPhrase}</p>
                        </div>
                    </div>
                </div>
                <div className='mt-6'>

                    <h2 className='font-semibold mb-2'>Address</h2>
                    <p className='text-sm'>

                        {user.address.street}, {user.address.suite}, {user.address.city},
                        {user.address.zipcode}
                    </p>
                </div>
            </div>
            <section className='mt-10'>

                <h2 className='text-2xl font-bold mb-4'> Posts </h2>
                <div className='grid gap-4'>

                    {userPosts.slice(0, 5).map(post => (
                        <article key={post.id} className='border rounded-2xl p-4'>

                            <h3 className='font-semibold capitalize'>

                                {post.title}
                            </h3>
                            <p className='text-sm text-gray-600 mt-2 line-clamp-3'>

                                {post.body}
                            </p>
                        </article>
                    ))}
                </div>
            </section>
            <section className='mt-10'>

                <h2 className='text-2xl font-bold mb-4'> Todos </h2>
                <div className='grid gap-2'>

                    {userTodos.slice(0, 10).map(todo => (
                        <div
                            key={todo.id}
                            className='border rounded-xl p-3 flex items-center justify-between'
                        >

                            <span>{todo.title}</span>
                            <span> {todo.completed ? '✅' : '⏳'} </span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}
