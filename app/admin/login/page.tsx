import type { Metadata } from 'next'
import { AdminLoginForm } from '@/components/admin/admin-login-form'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = {
  title: 'Админ нэвтрэх | FIFT GRADE',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <AuthShell title="АЖИЛТНЫ НЭВТРЭХ">
      <AdminLoginForm />
    </AuthShell>
  )
}
