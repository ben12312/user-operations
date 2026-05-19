export default function Loading () {
  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='animate-pulse space-y-4'>
        
        <div className='h-10 bg-gray-200 rounded w-60' />
        {[...Array(5)].map((_, i) => (
          <div key={i} className='h-16 bg-gray-200 rounded-2xl' />
        ))}
      </div>
    </div>
  )
}
