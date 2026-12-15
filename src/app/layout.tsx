import Link from 'next/link'
import './globals.css'

export const metadata = { title: 'Mi recetario' }

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="flex gap-4 p-4">
          <Link href="/">Inicio</Link>
          <Link href="/recetas">Recetas</Link>
          <Link href="/opiniones">Opiniones</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
