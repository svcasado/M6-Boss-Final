import Link from 'next/link'

export default function RecetasLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside className="w-48 p-4 flex flex-col gap-2">
        <h2 className="font-bold">Recetas</h2>
        <Link href="/recetas">Ver todas</Link>
      </aside>
      <section className="flex-1 p-8">{children}</section>
    </div>
  )
}
