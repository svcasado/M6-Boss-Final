import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Mi recetario</h1>
      <p className="mt-2">Recetas fáciles para cocinar en casa.</p>
      <p className="mt-2">
        <Link href="/recetas" className="underline">
          Ver las recetas
        </Link>
      </p>
    </main>
  )
}
