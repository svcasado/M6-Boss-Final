import Link from 'next/link'

type Receta = { id: number; name: string; image: string; prepTimeMinutes: number }

export default async function RecetasPage() {
  const res = await fetch('https://dummyjson.com/recipes?limit=8')
  if (!res.ok) throw new Error('No se han podido cargar las recetas')
  const datos = await res.json()
  const recetas: Receta[] = datos.recipes

  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {recetas.map((r) => (
        <li key={r.id} className="rounded border p-4">
          <img src={r.image} alt={r.name} />
          <Link href={`/recetas/${r.id}`} className="underline">
            {r.name}
          </Link>
          <p>{r.prepTimeMinutes} min</p>
        </li>
      ))}
    </ul>
  )
}
