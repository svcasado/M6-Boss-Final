'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="p-8">
      <h2 className="text-red-600">Algo ha fallado</h2>
      <p>{error.message}</p>
      <button onClick={reset} className="mt-2 underline">
        Reintentar
      </button>
    </div>
  )
}
