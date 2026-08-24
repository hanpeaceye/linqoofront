import { Bell, LogOut, Lock, Moon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { MenuList, MenuRow } from '@/components/common/MenuList'
import { SectionHeader } from '@/components/common/SectionHeader'
import { toast } from '@/components/common/Toast'
import { GENDER_LABEL, findPreset } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useLogout, useSession } from '@/hooks/auth/useSession'

export function SettingPage() {
  const navigate = useNavigate()
  const { user } = useSession()
  const logout = useLogout()
  const avatar = findPreset(user?.avatarPreset)

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast.success('로그아웃했어요')
        navigate(ROUTES.onboarding, { replace: true })
      },
    })
  }

  return (
    <section className="space-y-6 px-page-x py-page-y">
      {user ? (
        <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4">
          <Avatar name={user.nickname} src={avatar?.imageUrl} size="lg" ring="brand" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-md font-semibold text-foreground">{user.nickname}</p>
            <p className="truncate text-body-sm text-muted-foreground">
              {GENDER_LABEL[user.gender]} · {user.contact.masked}
            </p>
          </div>
        </div>
      ) : null}

      <div className="space-y-2">
        <SectionHeader title="계정" />
        <MenuList aria-label="계정 설정">
          <MenuRow label="개인정보" icon={Lock} onClick={() => toast.info('준비중입니다')} />
          <MenuRow label="알림 설정" icon={Bell} onClick={() => toast.info('준비중입니다')} />
        </MenuList>
      </div>

      <div className="space-y-2">
        <SectionHeader title="앱" />
        <MenuList aria-label="앱 설정">
          <MenuRow
            label="다크 모드"
            icon={Moon}
            value="시스템"
            onClick={() => toast.info('준비중입니다')}
          />
        </MenuList>
      </div>

      <Button
        type="button"
        variant="outline"
        fullWidth
        loading={logout.isPending}
        onClick={handleLogout}
        leftIcon={<LogOut className="size-4" aria-hidden />}
      >
        로그아웃
      </Button>
    </section>
  )
}
