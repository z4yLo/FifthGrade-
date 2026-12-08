'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function SignOutButton() {
  const router = useRouter()

  async function signOut() {
    await createClient().auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
    >
      ГАРАХ
    </button>
  )
}
