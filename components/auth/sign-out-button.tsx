'use client'

import { useRouter } from 'next/navigation'
import { secondaryButtonClass } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

export function SignOutButton() {
  const router = useRouter()

  async function signOut() {
    await createClient().auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button type="button" onClick={signOut} className={secondaryButtonClass}>ГАРАХ</button>
  )
}
