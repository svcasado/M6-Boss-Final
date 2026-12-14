import { NextResponse } from 'next/server'

const opiniones = [
  { id: 1, autor: 'Lucía', texto: 'La pizza margarita me salió a la primera.' },
]

export async function GET() {
  return NextResponse.json(opiniones)
}

export async function POST(request: Request) {
  const body = await request.json()
  if (!body.autor?.trim() || !body.texto?.trim()) {
    return NextResponse.json({ error: 'Faltan campos' }, { status: 400 })
  }
  const nueva = {
    id: opiniones.length + 1,
    autor: body.autor,
    texto: body.texto,
  }
  opiniones.push(nueva)
  return NextResponse.json(nueva, { status: 201 })
}
