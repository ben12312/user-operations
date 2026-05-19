"use client";

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { EnrichedUser } from '@/lib/types'

interface Props {
    users: EnrichedUser[]
}

const ITEMS_PER_PAGE = 5

export default function UserTable({ users }: Props) {
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('name')
    const [pendingOnly, setPendingOnly] = useState(false)

    const [currentPage, setCurrentPage] = useState(1)
    const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE)

    const filteredUsers = useMemo(() => {
        let data = [...users]

        if (search) {
            const query = search.toLowerCase()

            data = data.filter(
                user =>
                    user.name.toLowerCase().includes(query) ||
                    user.email.toLowerCase().includes(query)
            )
        }

        if (pendingOnly) {
            data = data.filter(
                u => u.activity.pendingTodos > 0
            )
        }

        if (sort === 'name') {
            data.sort((a, b) =>
                a.name.localeCompare(b.name)
            )
        }

        if (sort === 'pending') {
            data.sort(
                (a, b) =>
                    b.activity.pendingTodos -
                    a.activity.pendingTodos
            )
        }

        return data
    }, [users, search, sort, pendingOnly])

    useEffect(() => {
        setCurrentPage(1)
    }, [search, sort, pendingOnly])

    const totalPages = Math.ceil(
        filteredUsers.length / itemsPerPage
    )

    const paginatedUsers = useMemo(() => {
        const start =
            (currentPage - 1) * itemsPerPage

        const end = start + itemsPerPage

        return filteredUsers.slice(start, end)
    }, [
        filteredUsers,
        currentPage,
        itemsPerPage,
    ])

    return (
        <div className='space-y-4'>
            <div className='flex flex-col gap-4 md:flex-row md:items-center md:flex-wrap'>
                <input
                    type='text'
                    placeholder='Search users...'
                    className='border rounded-xl px-4 py-2 w-full md:w-80'
                    value={search}
                    onChange={e =>
                        setSearch(e.target.value)
                    }
                />

                <select
                    className='border rounded-xl px-4 py-2'
                    value={sort}
                    onChange={e =>
                        setSort(e.target.value)
                    }
                >
                    <option value='name'>
                        Sort by Name
                    </option>

                    <option value='pending'>
                        Most Pending Todos
                    </option>
                </select>

                <label className='flex items-center gap-2'>
                    <input
                        type='checkbox'
                        checked={pendingOnly}
                        onChange={() =>
                            setPendingOnly(
                                !pendingOnly
                            )
                        }
                    />

                    Pending todos only
                </label>

                <select
                    className='border rounded-xl px-4 py-2'
                    value={itemsPerPage}
                    onChange={e =>
                        setItemsPerPage(
                            Number(
                                e.target.value
                            )
                        )
                    }
                >
                    <option value={5}>
                        5 per page
                    </option>

                    <option value={10}>
                        10 per page
                    </option>

                    <option value={20}>
                        20 per page
                    </option>
                </select>
            </div>

            {/* Empty State */}
            {filteredUsers.length === 0 ? (
                <div className='border rounded-2xl p-10 text-center text-gray-500'>
                    No users found.
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className='hidden md:block overflow-x-auto border rounded-2xl'>
                        <table className='w-full'>
                            <thead className='bg-gray-100'>
                                <tr>
                                    <th className='text-left p-4'>
                                        Name
                                    </th>

                                    <th className='text-left p-4'>
                                        Email
                                    </th>

                                    <th className='text-left p-4'>
                                        Website
                                    </th>

                                    <th className='text-left p-4'>
                                        Posts
                                    </th>

                                    <th className='text-left p-4'>
                                        Completed
                                    </th>

                                    <th className='text-left p-4'>
                                        Pending
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {paginatedUsers.map(
                                    user => (
                                        <tr
                                            key={
                                                user.id
                                            }
                                            className='border-t hover:bg-gray-50 transition'
                                        >
                                            <td className='p-4'>
                                                <Link
                                                    href={`/users/${user.id}`}
                                                    className='font-medium text-blue-600 underline-offset-4 hover:underline'
                                                >
                                                    {
                                                        user.name
                                                    }
                                                </Link>
                                            </td>

                                            <td className='p-4'>
                                                {
                                                    user.email
                                                }
                                            </td>

                                            <td className='p-4'>
                                                {
                                                    user.website
                                                }
                                            </td>

                                            <td className='p-4'>
                                                {
                                                    user
                                                        .activity
                                                        .totalPosts
                                                }
                                            </td>

                                            <td className='p-4'>
                                                {
                                                    user
                                                        .activity
                                                        .completedTodos
                                                }
                                            </td>

                                            <td className='p-4'>
                                                {
                                                    user
                                                        .activity
                                                        .pendingTodos
                                                }
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile */}
                    <div className='grid gap-4 md:hidden'>
                        {paginatedUsers.map(
                            user => (
                                <Link
                                    href={`/users/${user.id}`}
                                    key={user.id}
                                    className='border rounded-2xl p-4 space-y-2'
                                >
                                    <div className='font-semibold'>
                                        {
                                            user.name
                                        }
                                    </div>

                                    <div className='text-sm text-gray-500 break-all'>
                                        {
                                            user.email
                                        }
                                    </div>

                                    <div className='flex gap-4 text-sm'>
                                        <span>
                                            Posts:{' '}
                                            {
                                                user
                                                    .activity
                                                    .totalPosts
                                            }
                                        </span>

                                        <span>
                                            Pending:{' '}
                                            {
                                                user
                                                    .activity
                                                    .pendingTodos
                                            }
                                        </span>
                                    </div>
                                </Link>
                            )
                        )}
                    </div>

                    {/* Pagination */}
                    <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between pt-4'>
                        {/* Page Info */}
                        <div className='text-sm text-gray-500'>
                            Showing{' '}
                            {(currentPage - 1) *
                                itemsPerPage +
                                1}{' '}
                            to{' '}
                            {Math.min(
                                currentPage *
                                itemsPerPage,
                                filteredUsers.length
                            )}{' '}
                            of{' '}
                            {filteredUsers.length}{' '}
                            users
                        </div>

                        {/* Controls */}
                        <div className='flex items-center gap-2'>
                            <button
                                onClick={() =>
                                    setCurrentPage(
                                        prev =>
                                            prev -
                                            1
                                    )
                                }
                                disabled={
                                    currentPage === 1
                                }
                                className='px-4 py-2 border rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100'
                            >
                                Previous
                            </button>

                            <div className='px-4 py-2 text-sm'>
                                Page{' '}
                                {
                                    currentPage
                                }{' '}
                                of{' '}
                                {totalPages}
                            </div>

                            <button
                                onClick={() =>
                                    setCurrentPage(
                                        prev =>
                                            prev +
                                            1
                                    )
                                }
                                disabled={
                                    currentPage ===
                                    totalPages
                                }
                                className='px-4 py-2 border rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100'
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

