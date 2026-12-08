import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type CurrentProfile = {
  id: string
  email: string | undefined
  full_name: string
  phone: string
  role: 'customer' | 'admin'
}

export async function getCurrentProfile(): Promise<CurrentProfile | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, phone, role')
    .eq('id', user.id)
    .maybeSingle()
  if (!profile) return null

  return {
    id: user.id,
    email: user.email,
    full_name: profile.full_name,
    phone: profile.phone,
    role: profile.role as CurrentProfile['role'],
  }
}

export async function requireAdmin(): Promise<CurrentProfile> {
  const profile = await getCurrentProfile()
  if (profile?.role !== 'admin') redirect('/admin/login')
  return profile
}
