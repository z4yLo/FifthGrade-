import { formatPrice } from '@/lib/products'
import type { MonthlySales } from '@/lib/reports'

export function MonthlySalesReport({ total, orderCount, monthStart }: MonthlySales) {
  const start = new Date(monthStart)
  const monthLabel = `${start.getFullYear()}.${String(start.getMonth() + 1).padStart(2, '0')}`

  return (
    <section aria-labelledby="monthly-sales-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.18em] text-[#5f625b]">ТАЙЛАН · {monthLabel}</span>
        <h2 id="monthly-sales-title" className="text-2xl font-semibold">САРЫН БОРЛУУЛАЛТ</h2>
      </div>
      <dl className="grid grid-cols-1 gap-6 border-y border-[#171916]/15 py-6 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-sm text-[#5f625b]">НИЙТ ОРЛОГО</dt>
          <dd className="text-3xl font-semibold">{formatPrice(total)}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-sm text-[#5f625b]">ЗАХИАЛГЫН ТОО</dt>
          <dd className="text-3xl font-semibold">{orderCount}</dd>
        </div>
      </dl>
    </section>
  )
}
