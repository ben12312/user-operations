'use client'
interface Props {
    error: Error
    reset: () => void
}
export default function GlobalError({ error, reset }: Props) {
    return (
        <html>
            <body>
                <div className='min-h-screen flex items-center justify-center p-6'>
                    <div className='text-center'>
                        <h1 className='text-4xl font-bold mb-4'> Application Error </h1>
                        <p className='text-gray-500 mb-6'> {error.message} </p>
                        <button
                            onClick={() => reset()}
                            className='px-5 py-3 bg-black text-white rounded-xl'
                        >
                            Retry
                        </button>
                    </div>
                </div>
            </body>
        </html>
    )
}
