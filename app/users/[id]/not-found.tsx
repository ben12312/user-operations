import Link from 'next/link'
export default function NotFound () {
  return (
    <div className='p-10 text-center'>
      <h1 className='text-3xl font-bold'> User Not Found </h1>
      <Link
        href='/users'
        className='text-blue-600 hover:underline mt-4 inline-block'
      >
        
        Back to users
      </Link>
    </div>
  )
}
