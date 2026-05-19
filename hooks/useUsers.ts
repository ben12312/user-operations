'use client'
import useSWR from 'swr'
import { EnrichedUser } from '@/lib/types'
const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('Failed to fetch')
  }
  return res.json()
}
export function useUsers () {
  const { data, error, isLoading } = useSWR<EnrichedUser[]>(
    '/api/users',
    fetcher
  )
  return { users: data, error, isLoading }
}
