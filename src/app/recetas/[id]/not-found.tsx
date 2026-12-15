import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2 className="text-xl font-bold">Esa receta no existe</h2>
      <p className="mt-2">
        <Link href="/recetas" className="underline">
          Volver a las recetas
        </Link>
      </p>
    </div>
  )
}
