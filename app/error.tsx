'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">出错了</h1>
        <p className="text-xl text-secondary mb-8">抱歉，出现了一些问题</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-primary text-white rounded-button hover:bg-gray-800"
        >
          重试
        </button>
      </div>
    </div>
  )
}
