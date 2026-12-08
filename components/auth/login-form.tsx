'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

export function LoginForm({ initialError = null }: { initialError?: string | null }) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(initialError)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    setPending(true)
    setError(null)
    const { error: signInError } = await createClient().auth.signInWithPassword({
      email: String(formData.get('email') ?? '').trim(),
      password: String(formData.get('password') ?? ''),
    })
    setPending(false)

    if (signInError) {
      setError(
        signInError.code === 'email_not_confirmed'
          ? 'Нэвтрэхийн өмнө имэйлээ баталгаажуулна уу.'
          : 'Имэйл эсвэл нууц үг буруу байна.',
      )
      return
    }

    router.push('/account')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="text-sm font-medium">ИМЭЙЛ
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">НУУЦ ҮГ
        <input name="password" type="password" required maxLength={72} autoComplete="current-password" className={fieldClass} />
      </label>
      {error && <p role="alert" className={errorTextClass}>{error}</p>}
      <button type="submit" disabled={pending} className={buttonClass}>{pending ? 'НЭВТРЭЖ БАЙНА…' : 'НЭВТРЭХ'}</button>
      <p className="text-sm text-[#192a56]/70">
        <Link href="/account/forgot-password" className="font-semibold text-[#192a56] underline underline-offset-4">Нууц үгээ мартсан уу?</Link>
      </p>
      <p className="text-sm text-[#192a56]/70">Бүртгэлгүй юу? <Link href="/account/sign-up" className="font-semibold text-[#192a56] underline underline-offset-4">Бүртгүүлэх</Link></p>
    </form>
  )
}
