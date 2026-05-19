import Link from 'next/link'
import { EnrichedUser } from '@/lib/types'
interface Props {
  user: EnrichedUser
}
export default function UserCard ({ user }: Props) {
  return (
    <Link
      href={`/users/${user.id}`}
      className='block border rounded-2xl p-4 bg-white hover:shadow-md transition'
    >
      
      <div className='flex items-start justify-between gap-4'>
        
        <div>
          
          <h3 className='font-semibold text-lg'> {user.name} </h3>
          <p className='text-sm text-gray-500 break-all'> {user.email} </p>
        </div>
        <div className='text-right text-sm'>
          
          <div> Posts: {user.activity.totalPosts} </div>
          <div> Pending: {user.activity.pendingTodos} </div>
        </div>
      </div>
    </Link>
  )
}
