import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AdminProductForm } from '@/components/admin/product-form'
import { AdminProductList } from '@/components/admin/product-list'
import { MonthlySalesReport } from '@/components/admin/monthly-sales-report'
import { UserRoleList } from '@/components/admin/user-role-list'
import { SignOutButton } from '@/components/auth/sign-out-button'
import { requireAdmin } from '@/lib/auth'
import { getProducts } from '@/lib/products-data'
import { getMonthlySales } from '@/lib/reports'
import { getManagedUsers } from '@/lib/users'

export const metadata: Metadata = {
  title: 'Админ | FIFT GRADE',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const [admin, products, sales, users] = await Promise.all([
    requireAdmin(),
    getProducts(),
    getMonthlySales(),
    getManagedUsers(),
  ])

  return (
    <main className="min-h-screen bg-[#f4f2ed] text-[#171916]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171916]/15 px-6 py-5 md:px-12">
        <Link href="/" className="text-sm font-semibold tracking-[0.2em]">FIFT GRADE</Link>
        <p className="text-sm text-[#5f625b]">Админ · {admin.email}</p>
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Дэлгүүр рүү буцах" className="rounded-full border border-[#171916]/30 p-2 transition-colors hover:bg-[#171916] hover:text-[#f4f2ed]">
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
          <SignOutButton />
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12">
        <MonthlySalesReport {...sales} />
        <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <AdminProductForm />
          <AdminProductList products={products} />
        </div>
        <UserRoleList users={users} currentUserId={admin.id} />
      </div>
    </main>
  )
}
