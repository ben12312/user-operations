interface Props {
  title: string
  description?: string
}
export default function EmptyState ({ title, description }: Props) {
  return (
    <div className='border rounded-2xl p-10 text-center bg-white'>
      <h3 className='text-xl font-semibold'> {title} </h3>
      {description && <p className='text-gray-500 mt-2'> {description} </p>}
    </div>
  )
}
