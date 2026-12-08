import { createAdminClient } from '@/lib/supabase/admin'

export type MonthlySales = {
  total: number
  orderCount: number
  monthStart: string
}

export async function getMonthlySales(now = new Date()): Promise<MonthlySales> {
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('clothing_orders')
    .select('total_mnt')
    .gte('created_at', monthStart.toISOString())

  if (error) throw new Error('Monthly sales could not be loaded')

  const rows = (data ?? []) as { total_mnt: number }[]
  return {
    total: rows.reduce((sum, row) => sum + row.total_mnt, 0),
    orderCount: rows.length,
    monthStart: monthStart.toISOString(),
  }
}
