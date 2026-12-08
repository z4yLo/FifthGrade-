'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

export function SignUpForm() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmationSent, setConfirmationSent] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const fullName = String(formData.get('full_name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    if (password.length < 8) {
      setError('Нууц үг дор хаяж 8 тэмдэгттэй байна.')
      return
    }

    setPending(true)
    setError(null)
    const { data, error: signUpError } = await createClient().auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
        data: { full_name: fullName, phone },
      },
    })
    setPending(false)

    if (signUpError) {
      setError(
        signUpError.code === 'over_email_send_rate_limit'
          ? 'Хэт олон оролдлоо. Хэсэг хугацаа өгөөд дахин оролдоно уу.'
          : 'Бүртгэл үүсгэж чадсангүй. Мэдээллээ шалгаад дахин оролдоно уу.',
      )
      return
    }

    if (data.session) {
      router.push('/account')
      router.refresh()
      return
    }
    setConfirmationSent(true)
  }

  if (confirmationSent) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-base leading-relaxed text-[#192a56]">Бид таны имэйл рүү баталгаажуулах холбоос илгээлээ. Холбоос дээр дарсны дараа нэвтэрч орно уу.</p>
        <Link href="/account/login" className={buttonClass}>НЭВТРЭХ ХУУДАС</Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="text-sm font-medium">НЭР
        <input name="full_name" required minLength={2} maxLength={100} autoComplete="name" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">УТАС
        <input name="phone" type="tel" required minLength={6} maxLength={30} autoComplete="tel" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">ИМЭЙЛ
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">НУУЦ ҮГ <span className="font-normal text-[#192a56]/70">дор хаяж 8 тэмдэгт</span>
        <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className={fieldClass} />
      </label>
      {error && <p role="alert" className={errorTextClass}>{error}</p>}
      <button type="submit" disabled={pending} className={buttonClass}>{pending ? 'БҮРТГЭЖ БАЙНА…' : 'БҮРТГҮҮЛЭХ'}</button>
      <p className="text-sm text-[#192a56]/70">Бүртгэлтэй юу? <Link href="/account/login" className="font-semibold text-[#192a56] underline underline-offset-4">Нэвтрэх</Link></p>
    </form>
  )
}
