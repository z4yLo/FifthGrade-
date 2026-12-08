'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { categoryNames } from '@/lib/products'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

export type ProductFormState = { error: string | null; saved: boolean }

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const MAX_PRICE_MNT = 10_000_000
const MAX_STOCK = 100_000
const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
} as const
const ASSIGNABLE_ROLES = ['admin', 'customer'] as const

function failure(error: string): ProductFormState {
  return { error, saved: false }
}

function refreshStorefront() {
  revalidatePath('/')
  revalidatePath('/admin')
}

function parseStock(value: FormDataEntryValue | null): number | null {
  const raw = String(value ?? '').trim()
  if (!/^\d+$/.test(raw)) return null
  const stock = Number(raw)
  return stock <= MAX_STOCK ? stock : null
}

export async function createProduct(_state: ProductFormState, formData: FormData): Promise<ProductFormState> {
  await requireAdmin()

  const name = String(formData.get('name') ?? '').trim()
  const category = String(formData.get('category') ?? '')
  const price = Number(formData.get('price'))
  const stock = parseStock(formData.get('stock'))
  const sizes = String(formData.get('sizes') ?? '').split(',').map((size) => size.trim()).filter(Boolean)
  const description = String(formData.get('description') ?? '').trim()
  const hasPatterns = formData.get('has_patterns') === 'on'
  const imageField = formData.get('image')

  if (name.length < 2 || name.length > 100) return failure('Барааны нэр 2-100 тэмдэгттэй байна.')
  if (!Object.hasOwn(categoryNames, category)) return failure('Ангилалаа сонгоно уу.')
  if (!Number.isInteger(price) || price <= 0 || price > MAX_PRICE_MNT) return failure('Үнийг бүхэл тоогоор оруулна уу.')
  if (stock === null) return failure('Үлдэгдлээ 0-100000 бүхэл тоогоор оруулна уу.')
  if (sizes.length < 1 || sizes.length > 20 || sizes.some((size) => size.length > 12)) {
    return failure('Хэмжээг таслалаар тусгаарлаж 1-20 оруулна уу.')
  }
  if (description.length > 200) return failure('Тайлбар 200 тэмдэгтээс хэтрэхгүй байна.')
  if (imageField !== null && typeof imageField !== 'string' && imageField.size > 0) {
    if (!(imageField.type in IMAGE_TYPES)) return failure('Зургийн төрөл JPG, PNG, WebP эсвэл AVIF байх ёстой.')
    if (imageField.size > MAX_IMAGE_SIZE) return failure('Зургийн хэмжээ 5 MB-аас хэтрэхгүй байна.')
  }

  const image = imageField instanceof File && imageField.size > 0 ? imageField : null
  if (image && (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL)) {
    return failure('Зураг хадгалах тохиргоо дутуу байна. SUPABASE_SERVICE_ROLE_KEY тохируулна уу.')
  }
  const admin = image ? createAdminClient() : null
  let imagePath: string | null = null
  let imageUrl: string | null = null

  if (image && admin) {
    imagePath = `${crypto.randomUUID()}.${IMAGE_TYPES[image.type as keyof typeof IMAGE_TYPES]}`
    const { error: uploadError } = await admin.storage
      .from('product-images')
      .upload(imagePath, image, { contentType: image.type, upsert: false })
    if (uploadError) {
      console.error('Product image upload failed:', uploadError.message)
      return failure('Зураг байршуулж чадсангүй. Storage тохиргоог шалгана уу.')
    }
    imageUrl = admin.storage.from('product-images').getPublicUrl(imagePath).data.publicUrl
  }

  const supabase = await createClient()
  const { error } = await supabase.from('products').insert({
    name,
    category,
    price_mnt: price,
    stock,
    sizes,
    description,
    image_url: imageUrl,
    has_patterns: hasPatterns,
  })
  if (error) {
    if (imagePath && admin) {
      const { error: cleanupError } = await admin.storage.from('product-images').remove([imagePath])
      if (cleanupError) console.error('Product image cleanup failed:', cleanupError.message)
    }
    console.error('Product save failed:', error.message)
    return failure('Барааг хадгалж чадсангүй.')
  }

  refreshStorefront()
  return { error: null, saved: true }
}

export async function updateStock(formData: FormData): Promise<void> {
  await requireAdmin()

  const id = String(formData.get('id') ?? '')
  const stock = parseStock(formData.get('stock'))
  if (!UUID_PATTERN.test(id) || stock === null) return

  const supabase = await createClient()
  await supabase.from('products').update({ stock }).eq('id', id)

  refreshStorefront()
}

export async function deleteProduct(formData: FormData): Promise<void> {
  await requireAdmin()

  const id = String(formData.get('id') ?? '')
  if (!UUID_PATTERN.test(id)) return

  const supabase = await createClient()
  await supabase.from('products').delete().eq('id', id)

  refreshStorefront()
}

export async function setUserRole(formData: FormData): Promise<void> {
  const admin = await requireAdmin()

  const id = String(formData.get('id') ?? '')
  const role = String(formData.get('role') ?? '')
  if (!UUID_PATTERN.test(id) || !ASSIGNABLE_ROLES.includes(role as (typeof ASSIGNABLE_ROLES)[number])) return
  if (id === admin.id) return

  const supabase = createAdminClient()
  await supabase.from('profiles').update({ role }).eq('id', id)

  revalidatePath('/admin')
}
