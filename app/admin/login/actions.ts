'use server'

import { createHash, timingSafeEqual } from 'node:crypto'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

export type AdminLoginState = { error: string | null }

const GENERIC_ERROR = 'Имэйл, нууц үг эсвэл ажилтны код буруу байна.'
const LOCKED_ERROR = 'Буруу оролдлого хэт олон байна. 15 минутын дараа дахин оролдоно уу.'
const ADMIN_CONFIG_ERROR = 'Админ нэвтрэлт тохируулаагүй байна. .env.local файлд SUPABASE_SERVICE_ROLE_KEY болон EMPLOYEE_CODE тохируулна уу.'
const MAX_FAILURES = 5
const LOCK_MS = 15 * 60 * 1000

type AdminClient = ReturnType<typeof createAdminClient>

function codeMatches(input: string, expected: string) {
  const inputHash = createHash('sha256').update(input).digest()
  const expectedHash = createHash('sha256').update(expected).digest()
  return timingSafeEqual(inputHash, expectedHash)
}

async function recordFailedAttempt(admin: AdminClient, email: string, previousFailures: number) {
  const failures = previousFailures + 1
  const locked = failures >= MAX_FAILURES

  await admin.from('admin_login_attempts').upsert({
    email,
    failed_count: locked ? 0 : failures,
    locked_until: locked ? new Date(Date.now() + LOCK_MS).toISOString() : null,
  })
}

export async function adminLogin(_state: AdminLoginState, formData: FormData): Promise<AdminLoginState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const code = String(formData.get('code') ?? '')
  const expectedCode = process.env.EMPLOYEE_CODE

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL || !expectedCode) {
    return { error: ADMIN_CONFIG_ERROR }
  }
  if (!email || !password || !code) return { error: GENERIC_ERROR }

  const admin = createAdminClient()
  const { data: attempt } = await admin
    .from('admin_login_attempts')
    .select('failed_count, locked_until')
    .eq('email', email)
    .maybeSingle()
  if (attempt?.locked_until && new Date(attempt.locked_until).getTime() > Date.now()) {
    return { error: LOCKED_ERROR }
  }

  const supabase = await createClient()
  const { data: signIn, error: signInError } = await supabase.auth.signInWithPassword({ email, password })
  const { data: allowed } = await admin
    .from('admin_allowlist')
    .select('email')
    .eq('email', email)
    .maybeSingle()

  if (signInError || !signIn.user || !allowed || !codeMatches(code, expectedCode)) {
    if (signIn.user) await supabase.auth.signOut()
    await recordFailedAttempt(admin, email, attempt?.failed_count ?? 0)
    return { error: GENERIC_ERROR }
  }

  await admin.from('admin_login_attempts').delete().eq('email', email)
  await admin.from('profiles').update({ role: 'admin' }).eq('id', signIn.user.id)
  redirect('/admin')
}
