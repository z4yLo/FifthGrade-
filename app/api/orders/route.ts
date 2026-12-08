import { NextResponse } from 'next/server'
import { patternOptions } from '@/lib/products'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const orderSchema = {
  name: (value: unknown) => typeof value === 'string' && value.trim().length >= 2 && value.trim().length <= 100,
  phone: (value: unknown) => typeof value === 'string' && value.trim().length >= 6 && value.trim().length <= 30,
  email: (value: unknown) => value === '' || (typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)),
  address: (value: unknown) => typeof value === 'string' && value.trim().length >= 5 && value.trim().length <= 500,
  notes: (value: unknown) => typeof value === 'string' && value.length <= 1000,
}

type ProductRow = {
  id: string
  name: string
  price_mnt: number
  stock: number
  sizes: string[]
  has_patterns: boolean
}

type StockReservation = { productId: string; previousStock: number }

async function releaseStock(supabase: ReturnType<typeof createAdminClient>, reservations: StockReservation[]) {
  await Promise.all(
    reservations.map(({ productId, previousStock }) =>
      supabase.from('products').update({ stock: previousStock }).eq('id', productId),
    ),
  )
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ error: 'Invalid order' }, { status: 400 })
  const order = body as Record<string, unknown>
  if (!orderSchema.name(order.customer_name) || !orderSchema.phone(order.phone) || !orderSchema.email(order.email ?? '') || !orderSchema.address(order.delivery_address) || !orderSchema.notes(order.notes ?? '')) {
    return NextResponse.json({ error: 'Please check your contact and delivery details' }, { status: 400 })
  }
  if (!Array.isArray(order.items) || order.items.length < 1 || order.items.length > 30) return NextResponse.json({ error: 'Order must contain between 1 and 30 items' }, { status: 400 })
  const items: unknown[] = order.items

  const requestedIds = items.map((item) => (item && typeof item === 'object' ? (item as Record<string, unknown>).productId : undefined))
  const productIds = [...new Set(requestedIds.filter((id): id is string => typeof id === 'string' && UUID_PATTERN.test(id)))]
  if (productIds.length === 0) return NextResponse.json({ error: 'Invalid product, size, or quantity' }, { status: 400 })

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'Order service is not configured' }, { status: 503 })
  }
  const supabase = createAdminClient()
  const { data: productRows, error: productsError } = await supabase
    .from('products')
    .select('id, name, price_mnt, stock, sizes, has_patterns')
    .in('id', productIds)
  if (productsError) return NextResponse.json({ error: 'Order service is unavailable' }, { status: 503 })
  const productsById = new Map(((productRows ?? []) as ProductRow[]).map((product) => [product.id, product]))

  const normalized = new Map<string, { productId: string; name: string; size: string; patternId: string | null; patternName: string | null; unitPrice: number; quantity: number }>()
  let total = 0
  for (const item of items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return NextResponse.json({ error: 'Invalid order item' }, { status: 400 })
    const line = item as Record<string, unknown>
    const product = typeof line.productId === 'string' ? productsById.get(line.productId) : undefined
    if (!product || typeof line.size !== 'string' || !product.sizes.includes(line.size) || !Number.isInteger(line.quantity) || Number(line.quantity) < 1 || Number(line.quantity) > 10) {
      return NextResponse.json({ error: 'Invalid product, size, or quantity' }, { status: 400 })
    }
    const selectedPattern = product.has_patterns ? patternOptions.find((pattern) => pattern.id === line.patternId) : undefined
    if (product.has_patterns && !selectedPattern) return NextResponse.json({ error: 'Choose a valid print for this item' }, { status: 400 })
    if (!product.has_patterns && line.patternId != null) return NextResponse.json({ error: 'Print options are only available on selected items' }, { status: 400 })

    const quantity = Number(line.quantity)
    const unitPrice = product.price_mnt + (selectedPattern?.extra ?? 0)
    total += unitPrice * quantity
    const key = `${product.id}:${line.size}:${selectedPattern?.id ?? ''}`
    const previous = normalized.get(key)
    if (previous && previous.quantity + quantity > 10) return NextResponse.json({ error: 'Maximum 10 of each item' }, { status: 400 })
    normalized.set(key, {
      productId: product.id,
      name: product.name,
      size: line.size,
      patternId: selectedPattern?.id ?? null,
      patternName: selectedPattern?.name ?? null,
      unitPrice,
      quantity: (previous?.quantity ?? 0) + quantity,
    })
  }
  if (total <= 0 || total > 100_000_000) return NextResponse.json({ error: 'Order total is outside the allowed range' }, { status: 400 })

  const quantityByProduct = new Map<string, number>()
  for (const line of normalized.values()) {
    quantityByProduct.set(line.productId, (quantityByProduct.get(line.productId) ?? 0) + line.quantity)
  }
  const reservePlan: { product: ProductRow; quantity: number }[] = []
  for (const [productId, quantity] of quantityByProduct) {
    const product = productsById.get(productId)
    if (!product || product.stock < quantity) {
      return NextResponse.json({ error: 'Not enough stock for an item in your order' }, { status: 409 })
    }
    reservePlan.push({ product, quantity })
  }

  const reservations: StockReservation[] = []
  for (const { product, quantity } of reservePlan) {
    const { data: reserved, error: reserveError } = await supabase
      .from('products')
      .update({ stock: product.stock - quantity })
      .eq('id', product.id)
      .eq('stock', product.stock)
      .select('id')
    if (reserveError || !reserved?.length) {
      await releaseStock(supabase, reservations)
      return NextResponse.json({ error: 'Stock changed while placing the order. Please try again.' }, { status: 409 })
    }
    reservations.push({ productId: product.id, previousStock: product.stock })
  }

  const authClient = await createClient()
  const { data: { user } } = await authClient.auth.getUser()

  const { error } = await supabase.from('clothing_orders').insert({
    customer_name: (order.customer_name as string).trim(),
    phone: (order.phone as string).trim(),
    email: typeof order.email === 'string' && order.email ? order.email.trim() : null,
    delivery_address: (order.delivery_address as string).trim(),
    notes: typeof order.notes === 'string' && order.notes.trim() ? order.notes.trim() : null,
    items: Array.from(normalized.values()),
    total_mnt: total,
    user_id: user?.id ?? null,
  })
  if (error) {
    await releaseStock(supabase, reservations)
    return NextResponse.json({ error: 'Could not save order' }, { status: 500 })
  }
  return NextResponse.json({ ok: true }, { status: 201 })
}
