import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { AuthShell, secondaryButtonClass } from '@/components/auth/auth-shell'
import { SignOutButton } from '@/components/auth/sign-out-button'
import { OrderHistory, type OrderSummary } from '@/components/account/order-history'
import { getCurrentProfile } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Миний бүртгэл | FIFT GRADE',
  robots: { index: false, follow: false },
}

async function getOwnOrders(): Promise<OrderSummary[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('clothing_orders')
    .select('id, items, total_mnt, status, created_at')
    .order('created_at', { ascending: false })

  if (error) throw new Error('Orders could not be loaded')

  return (data ?? []) as OrderSummary[]
}

export default async function AccountPage() {
  const profile = await getCurrentProfile()
  if (!profile) redirect('/account/login')
  const orders = await getOwnOrders()

  return (
    <AuthShell title={profile.full_name || 'Сайн байна уу'}>
      <dl className="flex flex-col divide-y divide-[#171916]/15 border-y border-[#171916]/15 text-sm">
        <div className="flex justify-between gap-4 py-4"><dt className="text-[#5f625b]">ИМЭЙЛ</dt><dd className="break-all">{profile.email}</dd></div>
        <div className="flex justify-between gap-4 py-4"><dt className="text-[#5f625b]">УТАС</dt><dd>{profile.phone || '—'}</dd></div>
        <div className="flex justify-between gap-4 py-4"><dt className="text-[#5f625b]">ЭРХ</dt><dd>{profile.role === 'admin' ? 'Админ' : 'Хэрэглэгч'}</dd></div>
      </dl>
      <OrderHistory orders={orders} />
      <div className="flex flex-wrap gap-3">
        {profile.role === 'admin' && <Link href="/admin" className={secondaryButtonClass}>АДМИН САМБАР</Link>}
        <SignOutButton />
      </div>
    </AuthShell>
  )
}
