'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

const RESET_NEXT_PATH = '/account/reset-password'

function resetRedirectUrl() {
  const callbackUrl = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`
  const url = new URL(callbackUrl)
  url.searchParams.set('next', RESET_NEXT_PATH)
  return url.toString()
}

export function ForgotPasswordForm() {
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim()

    setPending(true)
    setError(null)
    const { error: resetError } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: resetRedirectUrl(),
    })
    setPending(false)

    if (resetError?.status === 429) {
      setError('Хэт олон оролдлоо. Хэдэн минутын дараа дахин оролдоно уу.')
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col gap-5">
        <p role="status" className="text-sm leading-relaxed text-[#192a56]/80">
          Хэрэв энэ имэйл бүртгэлтэй бол нууц үг сэргээх холбоос илгээлээ. Имэйлээ шалгаад холбоосыг нээнэ үү.
        </p>
        <Link href="/account/login" className="text-sm font-semibold text-[#192a56] underline underline-offset-4">
          Нэвтрэх хуудас руу буцах
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="text-sm font-medium">ИМЭЙЛ
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
      </label>
      {error && <p role="alert" className={errorTextClass}>{error}</p>}
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? 'ИЛГЭЭЖ БАЙНА…' : 'СЭРГЭЭХ ХОЛБООС ИЛГЭЭХ'}
      </button>
      <p className="text-sm text-[#192a56]/70">
        Нууц үгээ санасан уу? <Link href="/account/login" className="font-semibold text-[#192a56] underline underline-offset-4">Нэвтрэх</Link>
      </p>
    </form>
  )
}
