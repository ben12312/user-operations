export default function SkeletonRow () {
  return (
    <div className='animate-pulse border rounded-2xl p-4 bg-white'>
      <div className='h-5 bg-gray-200 rounded w-1/3 mb-4' />
      <div className='space-y-2'>
        <div className='h-4 bg-gray-200 rounded' />
        <div className='h-4 bg-gray-200 rounded' />
      </div>
    </div>
  )
}
