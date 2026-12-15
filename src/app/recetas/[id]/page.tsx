import { notFound } from 'next/navigation'

type Receta = {
  id: number
  name: string
  image: string
  cuisine: string
  prepTimeMinutes: number
  ingredients: string[]
}

export default async function RecetaPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const res = await fetch(`https://dummyjson.com/recipes/${id}`)
  if (res.status === 404) notFound()
  if (!res.ok) throw new Error('No se ha podido cargar la receta')
  const receta: Receta = await res.json()

  return (
    <article>
      <img src={receta.image} alt={receta.name} className="w-64" />
      <h1 className="text-2xl font-bold">{receta.name}</h1>
      <p className="mt-2">
        {receta.cuisine} · {receta.prepTimeMinutes} min
      </p>
      <ul className="mt-2 list-disc pl-6">
        {receta.ingredients.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </article>
  )
}
