'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { buttonClass, errorTextClass, fieldClass } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

const MIN_PASSWORD_LENGTH = 8

export function ResetPasswordForm() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const password = String(formData.get('password') ?? '')
    const confirmation = String(formData.get('confirmation') ?? '')

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError('Нууц үг дор хаяж 8 тэмдэгттэй байна.')
      return
    }
    if (password !== confirmation) {
      setError('Нууц үг таарахгүй байна.')
      return
    }

    setPending(true)
    setError(null)
    const { error: updateError } = await createClient().auth.updateUser({ password })
    setPending(false)

    if (updateError) {
      setError('Нууц үгийг шинэчилж чадсангүй. Холбоосыг дахин ашиглана уу.')
      return
    }

    router.push('/account')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="text-sm font-medium">ШИНЭ НУУЦ ҮГ
        <span className="ml-1 font-normal text-[#192a56]/60">дор хаяж 8 тэмдэгт</span>
        <input name="password" type="password" required minLength={MIN_PASSWORD_LENGTH} maxLength={72} autoComplete="new-password" className={fieldClass} />
      </label>
      <label className="text-sm font-medium">ШИНЭ НУУЦ ҮГ ДАХИН
        <input name="confirmation" type="password" required minLength={MIN_PASSWORD_LENGTH} maxLength={72} autoComplete="new-password" className={fieldClass} />
      </label>
      {error && <p role="alert" className={errorTextClass}>{error}</p>}
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? 'ХАДГАЛЖ БАЙНА…' : 'НУУЦ ҮГ ШИНЭЧЛЭХ'}
      </button>
    </form>
  )
}
