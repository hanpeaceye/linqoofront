import { Link } from 'react-router-dom'
import { ChevronRight, Settings, UserCircle, Users } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { ProfileCard } from '@/components/common/ProfileCard'
import { EmptyState } from '@/components/ui/empty-state'
import { ROUTES } from '@/constants/routes'
import { useCurrentUserProfileQuery } from '@/hooks/users/useCurrentUserQuery'

const MENU_ITEMS = [
  { label: '아바타 설정', href: ROUTES.avatar, icon: UserCircle },
  { label: '친구', href: ROUTES.friends, icon: Users },
  { label: '설정', href: ROUTES.settings, icon: Settings },
] as const

export function ProfilePage() {
  const { data: profile, isLoading, isError } = useCurrentUserProfileQuery()

  if (isLoading) {
    return <PageLoading label="프로필을 불러오는 중..." />
  }

  if (isError || !profile) {
    return (
      <EmptyState
        title="프로필을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  return (
    <section className="space-y-4 px-page-x py-page-y">
      <ProfileCard profile={profile} compact />

      <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4">
        <Avatar name={profile.name} src={profile.avatarUrl} size="lg" ring="brand" />
        <div className="min-w-0 flex-1">
          <p className="text-body-md font-semibold text-foreground">{profile.name}</p>
          <p className="text-body-sm text-muted-foreground">@{profile.handle}</p>
        </div>
        <Button variant="outline" size="sm" render={<Link to={ROUTES.avatar} />}>
          편집
        </Button>
      </div>

      <nav aria-label="프로필 메뉴" className="overflow-hidden rounded-xl border border-border/70">
        {MENU_ITEMS.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            to={href}
            className="flex items-center gap-3 border-b border-border/60 px-4 py-3 last:border-b-0 hover:bg-muted/40"
          >
            <Icon className="size-5 text-muted-foreground" aria-hidden />
            <span className="flex-1 text-body-md text-foreground">{label}</span>
            <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
          </Link>
        ))}
      </nav>
    </section>
  )
}
