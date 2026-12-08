import { setUserRole } from '@/app/admin/actions'
import { secondaryButtonClass } from '@/components/auth/auth-shell'
import type { ManagedUser } from '@/lib/users'

type UserRoleListProps = {
  users: ManagedUser[]
  currentUserId: string
}

export function UserRoleList({ users, currentUserId }: UserRoleListProps) {
  return (
    <section aria-labelledby="user-list-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.18em] text-[#5f625b]">ХЭРЭГЛЭГЧ</span>
        <h2 id="user-list-title" className="text-2xl font-semibold">ХЭРЭГЛЭГЧИЙН ЭРХ ({users.length})</h2>
      </div>
      {users.length === 0 ? (
        <p className="text-sm text-[#5f625b]">Одоогоор хэрэглэгч алга.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-[#171916]/15 border-y border-[#171916]/15">
          {users.map((user) => {
            const isAdmin = user.role === 'admin'
            const isSelf = user.id === currentUserId
            return (
              <li key={user.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{user.full_name || 'Нэргүй'}</p>
                  <p className="text-sm text-[#5f625b]">
                    {user.phone || '—'} · {isAdmin ? 'Админ' : 'Хэрэглэгч'}
                  </p>
                </div>
                {isSelf ? (
                  <p className="text-sm text-[#5f625b]">Өөрийн эрхийг өөрчлөх боломжгүй</p>
                ) : (
                  <form action={setUserRole}>
                    <input type="hidden" name="id" value={user.id} />
                    <input type="hidden" name="role" value={isAdmin ? 'customer' : 'admin'} />
                    <button type="submit" className={secondaryButtonClass}>
                      {isAdmin ? 'АДМИН ЭРХ ХАСАХ' : 'АДМИН ЭРХ ОЛГОХ'}
                    </button>
                  </form>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
