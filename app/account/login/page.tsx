import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Нэвтрэх | FIFT GRADE',
  robots: { index: false, follow: false },
}

const CONFIRMATION_FAILED_MESSAGE = 'Имэйл баталгаажуулах холбоос хүчингүй эсвэл хугацаа дууссан байна. Дахин бүртгүүлнэ үү.'

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams

  return (
    <AuthShell
      title="НЭВТРЭХ"
      image={{ src: '/images/auth-models.png', alt: 'Цагаан свитшот, баггги жинс өмссөн 18-20 насны хоёр загвар' }}
    >
      <LoginForm initialError={error === 'auth' ? CONFIRMATION_FAILED_MESSAGE : null} />
    </AuthShell>
  )
}
