import { BrandStorefront } from '@/components/brand-storefront'
import { getCurrentProfile } from '@/lib/auth'
import { getProducts } from '@/lib/products-data'

export default async function Page() {
  const [products, profile] = await Promise.all([getProducts(), getCurrentProfile()])

  return <BrandStorefront products={products} isAdmin={profile?.role === 'admin'} isSignedIn={profile !== null} />
}
