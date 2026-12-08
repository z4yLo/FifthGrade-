import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { SignUpForm } from '@/components/auth/sign-up-form'

export const metadata: Metadata = {
  title: 'Бүртгүүлэх | FIFT GRADE',
  robots: { index: false, follow: false },
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="БҮРТГҮҮЛЭХ"
      image={{ src: '/images/auth-models.png', alt: 'Цагаан свитшот, баггги жинс өмссөн 18-20 насны хоёр загвар' }}
    >
      <SignUpForm />
    </AuthShell>
  )
}
