import { patternOptions, type Product } from '@/lib/products'
import { createClient } from '@/lib/supabase/server'

type ProductRow = {
  id: string
  name: string
  category: string
  price_mnt: number
  stock: number
  sizes: string[]
  description: string
  tone: string
  image_position: string
  image_url: string | null
  has_patterns: boolean
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, price_mnt, stock, sizes, description, tone, image_position, image_url, has_patterns')
    .order('created_at', { ascending: true })
    .order('name', { ascending: true })

  if (error) throw new Error('Products could not be loaded')

  return ((data ?? []) as ProductRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price_mnt,
    stock: row.stock,
    sizes: row.sizes,
    tone: row.tone,
    imagePosition: row.image_position,
    imageUrl: row.image_url,
    description: row.description,
    patterns: row.has_patterns ? patternOptions : undefined,
  }))
}
