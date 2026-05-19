export default function UserDetailLoading () {
  return (
    <div className='container mx-auto px-4 py-8 animate-pulse'>
      
      <div className='h-10 w-40 bg-gray-200 rounded mb-6' />
      <div className='border rounded-3xl p-6 space-y-4'>
        
        <div className='h-8 w-60 bg-gray-200 rounded' />
        <div className='grid md:grid-cols-2 gap-6'>
          
          <div className='space-y-3'>
            
            <div className='h-4 bg-gray-200 rounded' />
            <div className='h-4 bg-gray-200 rounded' />
            <div className='h-4 bg-gray-200 rounded' />
          </div>
          <div className='space-y-3'>
            
            <div className='h-4 bg-gray-200 rounded' />
            <div className='h-4 bg-gray-200 rounded' />
          </div>
        </div>
      </div>
    </div>
  )
}
