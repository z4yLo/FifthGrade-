'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { adminLogin, type AdminLoginState } from '@/app/admin/login/actions'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'

const initialState: AdminLoginState = { error: null }

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(adminLogin, initialState)

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <label className="text-sm font-medium">ИМЭЙЛ
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">НУУЦ ҮГ
        <input name="password" type="password" required maxLength={72} autoComplete="current-password" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">АЖИЛТНЫ КОД
        <input name="code" type="password" required maxLength={128} autoComplete="off" className={fieldClass} />
      </label>
      {state.error && <p role="alert" className={errorTextClass}>{state.error}</p>}
      <button type="submit" disabled={pending} className={buttonClass}>{pending ? 'НЭВТРЭЖ БАЙНА…' : 'НЭВТРЭХ'}</button>
      <p className="text-sm text-[#192a56]/70">Админ эрх авах имэйлээрээ <Link href="/account/sign-up" className="font-semibold text-[#192a56] underline underline-offset-4">бүртгүүлж</Link>, имэйлээ баталгаажуулсны дараа нэвтэрнэ үү.</p>
    </form>
  )
}
