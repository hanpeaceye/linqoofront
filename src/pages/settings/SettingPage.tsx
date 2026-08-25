import { Lock, LogOut, UserPen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { SegmentedControl } from '@/components/auth/SegmentedControl'
import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { MenuList, MenuRow } from '@/components/common/MenuList'
import { SectionHeader } from '@/components/common/SectionHeader'
import { SwitchRow } from '@/components/common/Switch'
import { toast } from '@/components/common/Toast'
import { GENDER_LABEL, findPreset } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useLogout, useSession } from '@/hooks/auth/useSession'
import { useNotificationSettingsStore } from '@/store/ui/notification-settings.store'
import { THEME_OPTIONS, useThemeStore } from '@/store/ui/theme.store'

export function SettingPage() {
  const navigate = useNavigate()
  const { user } = useSession()
  const logout = useLogout()
  const avatar = findPreset(user?.avatarPreset)

  const themeMode = useThemeStore((state) => state.mode)
  const setThemeMode = useThemeStore((state) => state.setMode)

  const notifications = useNotificationSettingsStore((state) => state.settings)
  const setNotification = useNotificationSettingsStore((state) => state.set)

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
        <button
          type="button"
          onClick={() => navigate(ROUTES.profileEdit)}
          className="flex w-full items-center gap-3 rounded-xl border border-border/70 bg-card p-4 text-left transition-colors hover:bg-muted/30 active:bg-muted/50"
        >
          <Avatar name={user.nickname} src={avatar?.imageUrl} size="lg" ring="brand" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-md font-semibold text-foreground">{user.nickname}</p>
            <p className="truncate text-body-sm text-muted-foreground">
              {GENDER_LABEL[user.gender]} · {user.contact.masked}
            </p>
          </div>
          <span className="shrink-0 text-body-sm text-brand">편집</span>
        </button>
      ) : null}

      <div className="space-y-2">
        <SectionHeader title="계정" />
        <MenuList aria-label="계정 설정">
          <MenuRow label="프로필 편집" icon={UserPen} to={ROUTES.profileEdit} />
          <MenuRow label="개인정보" icon={Lock} onClick={() => toast.info('준비중입니다')} />
        </MenuList>
      </div>

      <div className="space-y-2">
        <SectionHeader title="알림" />
        <MenuList aria-label="알림 설정">
          <SwitchRow
            id="notify-push"
            label="푸시 알림"
            description="끄면 아래 알림도 함께 꺼져요"
            checked={notifications.push}
            onCheckedChange={(checked) => setNotification('push', checked)}
          />
          <SwitchRow
            id="notify-plaza"
            label="광장 채팅"
            checked={notifications.push && notifications.plazaChat}
            disabled={!notifications.push}
            onCheckedChange={(checked) => setNotification('plazaChat', checked)}
          />
          <SwitchRow
            id="notify-friend"
            label="친구 요청"
            checked={notifications.push && notifications.friendRequest}
            disabled={!notifications.push}
            onCheckedChange={(checked) => setNotification('friendRequest', checked)}
          />
        </MenuList>
      </div>

      <div className="space-y-2">
        <SectionHeader title="화면" />
        <div className="rounded-xl border border-border/70 bg-card p-4">
          <p className="mb-3 text-body-md text-foreground">테마</p>
          <SegmentedControl
            aria-label="테마"
            value={themeMode}
            onChange={setThemeMode}
            options={THEME_OPTIONS}
          />
        </div>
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
