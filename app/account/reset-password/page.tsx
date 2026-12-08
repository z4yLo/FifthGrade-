import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export const metadata: Metadata = {
  title: 'Шинэ нууц үг | FIFT GRADE',
  robots: { index: false, follow: false },
}

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="ШИНЭ НУУЦ ҮГ"
      image={{ src: '/images/auth-models.png', alt: 'Цагаан свитшот, баггги жинс өмссөн 18-20 насны хоёр загвар' }}
    >
      <ResetPasswordForm />
    </AuthShell>
  )
}
