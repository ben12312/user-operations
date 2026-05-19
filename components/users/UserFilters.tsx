interface Props {
  search: string
  sort: string
  pendingOnly: boolean
  onSearch: (value: string) => void
  onSort: (value: string) => void
  onPendingOnly: () => void
}
export default function UserFilters ({
  search,
  sort,
  pendingOnly,
  onSearch,
  onSort,
  onPendingOnly
}: Props) {
  return (
    <div className='flex flex-col gap-4 md:flex-row'>
      
      <input
        type='text'
        value={search}
        onChange={e => onSearch(e.target.value)}
        placeholder='Search users...'
        className='border rounded-xl px-4 py-2 w-full md:w-80'
      />
      <select
        value={sort}
        onChange={e => onSort(e.target.value)}
        className='border rounded-xl px-4 py-2'
      >
        
        <option value='name'> Sort by Name </option>
        <option value='pending'> Most Pending Todos </option>
      </select>
      <label className='flex items-center gap-2'>
        
        <input
          type='checkbox'
          checked={pendingOnly}
          onChange={onPendingOnly}
        />
        Pending only
      </label>
    </div>
  )
}
