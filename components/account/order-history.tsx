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
      <h2 id="order-history-title" className="text-sm font-semibold tracking-[0.18em]">ЗАХИАЛГЫН ТҮҮХ</h2>
      {orders.length === 0 ? (
        <p className="text-sm text-[#5f625b]">Одоогоор захиалга алга.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-[#171916]/15 border-y border-[#171916]/15">
          {orders.map((order) => (
            <li key={order.id} className="flex flex-col gap-2 py-4 text-sm">
              <div className="flex justify-between gap-4">
                <time dateTime={order.created_at} className="text-[#5f625b]">
                  {new Date(order.created_at).toLocaleDateString('mn-MN')}
                </time>
                <span className="font-medium">{formatPrice(order.total_mnt)}</span>
              </div>
              <ul className="flex flex-col gap-1 text-[#5f625b]">
                {order.items.map((item, index) => (
                  <li key={`${item.name}-${item.size}-${index}`}>
                    {item.name} · {item.size}
                    {item.patternName ? ` · ${item.patternName}` : ''} × {item.quantity}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5f625b]">{order.status}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
