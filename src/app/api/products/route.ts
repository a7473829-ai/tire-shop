import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import type { Tire } from '@/types/tire'

const DATA_PATH = path.join(process.cwd(), 'src', 'data', 'tires.json')

function readTires(): Tire[] {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw) as Tire[]
}

function writeTires(tires: Tire[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(tires, null, 2), 'utf-8')
}

export async function GET() {
  try {
    const tires = readTires()
    return NextResponse.json(tires)
  } catch {
    return NextResponse.json({ error: 'Failed to read tires' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, brand, price, width, profile, diameter, season, description } = body

    if (!name || !brand || !price || !width || !profile || !diameter || !season) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const tires = readTires()
    const newTire: Tire = {
      id: String(Date.now()),
      name,
      brand,
      price: Number(price),
      width: Number(width),
      profile: Number(profile),
      diameter: Number(diameter),
      season,
      description: description ?? '',
      inStock: true,
      stockCount: 10,
      rating: 4.5,
      reviewCount: 0,
      image: `/tires/default.svg`,
      features: [],
      speedIndex: 'V',
      loadIndex: 91,
    }

    tires.push(newTire)
    writeTires(tires)

    return NextResponse.json(newTire, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to save tire' }, { status: 500 })
  }
}
