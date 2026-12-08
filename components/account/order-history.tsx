import { ShoppingBag } from 'lucide-react'
import { formatPrice } from '@/lib/products'

export type OrderItem = {
  name: string
  size: string
  patternName: string | null
  quantity: number
}

export type OrderSummary = {
  id: string
  items: OrderItem[]
  total_mnt: number
  status: string
  created_at: string
}

type OrderHistoryProps = {
  orders: OrderSummary[]
}

export function OrderHistory({ orders }: OrderHistoryProps) {
  return (
    <section aria-labelledby="order-history-title" className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#c4d2c8]/60">FIFT GRADE / ORDERS</p>
          <h2 id="order-history-title" className="mt-1 text-lg font-semibold tracking-[0.08em] text-[#f4f2ed]">ЗАХИАЛГЫН ТҮҮХ</h2>
        </div>
        <span className="rounded-full bg-[#314346] px-3 py-1 text-xs text-[#d3dcda]">{orders.length} захиалга</span>
      </div>
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 px-5 py-8 text-center">
          <ShoppingBag size={21} className="mx-auto text-[#c4d2c8]" aria-hidden="true" />
          <p className="mt-3 text-sm text-[#d3dcda]/70">Одоогоор захиалга алга.</p>
          <a href="/" className="mt-4 inline-flex rounded-full bg-[#c4d2c8] px-5 py-2.5 text-xs font-bold tracking-wide text-[#172223] transition-colors hover:bg-white">
            ДЭЛГҮҮР ҮЗЭХ
          </a>
        </div>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {orders.map((order) => (
            <li key={order.id} className="flex flex-col gap-3 rounded-2xl bg-black/15 p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <time dateTime={order.created_at} className="text-xs text-[#c4d2c8]/70">
                  {new Date(order.created_at).toLocaleDateString('mn-MN', { year: 'numeric', month: 'short', day: 'numeric' })}
                </time>
                <span className="font-semibold text-[#f4f2ed]">{formatPrice(order.total_mnt)}</span>
              </div>
              <ul className="flex flex-col gap-1.5 border-t border-white/10 pt-3 text-[#d3dcda]/80">
                {order.items.map((item, index) => (
                  <li key={`${item.name}-${item.size}-${index}`}>
                    {item.name} · {item.size}
                    {item.patternName ? ` · ${item.patternName}` : ''} × {item.quantity}
                  </li>
                ))}
              </ul>
              <p className="w-fit rounded-full bg-[#c4d2c8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#c4d2c8]">{order.status}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
