export type PatternOption = { id: string; name: string; extra: number; swatch: string }

export type Product = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  sizes: string[]
  tone: string
  imagePosition: string
  imageUrl: string | null
  patterns?: PatternOption[]
  description: string
}

export const patternOptions: PatternOption[] = [
  { id: 'classic', name: 'Classic mark', extra: 0, swatch: '#d8d4c8' },
  { id: 'orbit', name: 'Orbit print', extra: 12000, swatch: '#b6c3ae' },
  { id: 'nomad', name: 'Nomad graphic', extra: 18000, swatch: '#c98d65' },
]

export const categoryNames: Record<string, string> = {
  'T-shirts': 'Футболк',
  Hoodies: 'Худи',
  Denim: 'Жийнс',
  Active: 'Спорт',
  Accessories: 'Дагалдах хэрэгсэл',
}

export const formatPrice = (price: number) => `${price.toLocaleString('en-US')}₮`
