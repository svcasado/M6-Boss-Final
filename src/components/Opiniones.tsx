'use client'

import { useState } from 'react'

type Opinion = { id: number; autor: string; texto: string }

export default function Opiniones() {
  const [opiniones, setOpiniones] = useState<Opinion[]>([])

  async function cargar() {
    const res = await fetch('/api/opiniones')
    const datos = await res.json()
    setOpiniones(datos)
  }

  return (
    <div className="mt-4">
      <button
        onClick={cargar}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Cargar opiniones
      </button>
      <ul className="mt-4 space-y-2">
        {opiniones.map((o) => (
          <li key={o.id}>
            <strong>{o.autor}</strong> {o.texto}
          </li>
        ))}
      </ul>
    </div>
  )
}
