import { Post } from '@/lib/types'
interface Props {
  posts: Post[]
}
export default function UserPosts ({ posts }: Props) {
  if (posts.length === 0) {
    return <div className='text-gray-500'> No posts available. </div>
  }
  return (
    <div className='grid gap-4'>
      
      {posts.map(post => (
        <article key={post.id} className='border rounded-2xl p-4 bg-white'>
          
          <h3 className='font-semibold capitalize'> {post.title} </h3>
          <p className='text-sm text-gray-600 mt-2 line-clamp-3'>
            
            {post.body}
          </p>
        </article>
      ))}
    </div>
  )
}
