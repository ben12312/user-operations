import { Todo } from '@/lib/types'
interface Props {
  todos: Todo[]
}
export default function UserTodos ({ todos }: Props) {
  if (todos.length === 0) {
    return <div className='text-gray-500'> No todos available. </div>
  }
  return (
    <div className='grid gap-2'>
      {todos.map(todo => (
        <div
          key={todo.id}
          className='border rounded-xl p-3 bg-white flex items-center justify-between gap-4'
        >
          <span className='text-sm'> {todo.title} </span>
          <span> {todo.completed ? '✅' : '⏳'} </span>
        </div>
      ))}
    </div>
  )
}
