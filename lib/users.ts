import { createAdminClient } from '@/lib/supabase/admin'

export type ManagedUser = {
  id: string
  full_name: string
  phone: string
  role: string
  created_at: string
}

export async function getManagedUsers(): Promise<ManagedUser[]> {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, phone, role, created_at')
    .order('created_at', { ascending: false })

  if (error) throw new Error('Users could not be loaded')

  return (data ?? []) as ManagedUser[]
}
