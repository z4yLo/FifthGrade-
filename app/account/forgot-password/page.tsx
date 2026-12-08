import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form'

export const metadata: Metadata = {
  title: 'Нууц үг сэргээх | FIFT GRADE',
  robots: { index: false, follow: false },
}

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="НУУЦ ҮГ СЭРГЭЭХ"
      image={{ src: '/images/auth-models.png', alt: 'Цагаан свитшот, баггги жинс өмссөн 18-20 насны хоёр загвар' }}
    >
      <ForgotPasswordForm />
    </AuthShell>
  )
}
