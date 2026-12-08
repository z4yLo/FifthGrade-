import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, ArrowUpRight, Mail, ShieldCheck, ShoppingBag, UserRound } from 'lucide-react'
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
  const initials = profile.full_name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toLocaleUpperCase())
    .join('') || 'FG'

  return (
    <main className="min-h-screen bg-[#111b1d] px-4 py-8 text-[#f4f2ed] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          aria-label="Дэлгүүр рүү буцах"
          className="mb-6 inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#111b1d]"
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </Link>

        <section className="overflow-hidden rounded-3xl bg-[#1d2c2e] shadow-2xl shadow-black/20">
          <div className="relative h-48 sm:h-64">
            <Image
              src="/images/hero-streetwear.png"
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 100vw, 1024px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1d2c2e] via-[#1d2c2e]/15 to-black/10" />
            <span className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-sm">
              FIFT GRADE / ACCOUNT
            </span>
          </div>

          <div className="relative px-5 pb-7 sm:px-10 sm:pb-10">
            <div className="-mt-14 flex flex-col gap-6 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex min-w-0 items-end gap-4">
                <div
                  aria-label={`${profile.full_name || 'FIFT GRADE'} профайл`}
                  className="flex size-28 shrink-0 items-center justify-center rounded-full border-4 border-[#1d2c2e] bg-[#c4d2c8] text-3xl font-semibold tracking-wide text-[#172223] shadow-lg sm:size-32"
                >
                  {initials}
                </div>
                <div className="min-w-0 pb-1">
                  <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] text-[#c4d2c8]/70">МИНИЙ ПРОФАЙЛ</p>
                  <h1 className="truncate text-2xl font-semibold sm:text-3xl">{profile.full_name || 'FIFT GRADE хэрэглэгч'}</h1>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-[#c4d2c8]/75">
                    <Mail size={14} aria-hidden="true" />
                    <span className="truncate">{profile.email}</span>
                  </p>
                </div>
              </div>

              <nav aria-label="Профайлын холбоосууд" className="grid grid-cols-2 gap-2 sm:w-56 sm:grid-cols-1">
                <a href="#orders" className="flex items-center justify-between rounded-full bg-[#314346] px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors hover:bg-[#43585a]">
                  <span className="flex items-center gap-2"><ShoppingBag size={15} aria-hidden="true" /> ЗАХИАЛГУУД</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <Link href="/" className="flex items-center justify-between rounded-full bg-[#314346] px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors hover:bg-[#43585a]">
                  <span>ДЭЛГҮҮР</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </nav>
            </div>

            <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-sm leading-6 text-[#d3dcda]/80">
                  FIFT GRADE-ийн хэрэглэгчийн бүртгэл. Захиалга болон бүртгэлийн мэдээллээ эндээс хараарай.
                </p>
                <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl bg-black/15 px-4 py-3">
                    <UserRound size={17} className="text-[#c4d2c8]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] tracking-[0.15em] text-[#c4d2c8]/60">УТАС</dt>
                      <dd className="mt-0.5">{profile.phone || 'Бүртгүүлээгүй'}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-black/15 px-4 py-3">
                    <ShieldCheck size={17} className="text-[#c4d2c8]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] tracking-[0.15em] text-[#c4d2c8]/60">БҮРТГЭЛИЙН ЭРХ</dt>
                      <dd className="mt-0.5">{profile.role === 'admin' ? 'Админ' : 'Хэрэглэгч'}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-2">
                {profile.role === 'admin' && (
                  <Link href="/admin" className="inline-flex items-center gap-2 rounded-full bg-[#c4d2c8] px-5 py-3 text-xs font-bold tracking-wide text-[#172223] transition-colors hover:bg-white">
                    АДМИН САМБАР <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
                <SignOutButton />
              </div>
            </div>
          </div>
        </section>

        <div id="orders" className="mt-8 rounded-3xl bg-[#1d2c2e] p-5 sm:p-8">
          <OrderHistory orders={orders} />
        </div>
      </div>
    </main>
  )
}
