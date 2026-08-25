import { Link } from 'react-router-dom'
import { Bell, Settings, UserCircle, UserPen, Users } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { buttonVariants } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { MenuList, MenuRow } from '@/components/common/MenuList'
import { SectionHeader } from '@/components/common/SectionHeader'
import { StatRow } from '@/components/common/StatRow'
import { EmptyState } from '@/components/ui/empty-state'
import { findPreset } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useSession } from '@/hooks/auth/useSession'
import { useCurrentUserProfileQuery } from '@/hooks/users/useCurrentUserQuery'
import { cn } from '@/utils/cn'

export function ProfilePage() {
  const { data: profile, isLoading, isError } = useCurrentUserProfileQuery()
  const { user } = useSession()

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

  // 가입할 때 정한 닉네임·아바타가 있으면 그쪽을 우선 보여준다.
  const displayName = user?.nickname ?? profile.name
  const avatarUrl = findPreset(user?.avatarPreset)?.imageUrl ?? profile.avatarUrl

  return (
    <section className="space-y-6 px-page-x py-page-y">
      <header className="flex items-start gap-4">
        <Avatar name={displayName} src={avatarUrl} size="xl" ring="brand" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-title-lg text-foreground">{displayName}</h1>
            {profile.isVerified ? (
              <Badge variant="info" size="sm">
                Verified
              </Badge>
            ) : null}
          </div>
          <p className="text-body-sm text-muted-foreground">@{profile.handle}</p>
          {profile.bio ? (
            <p className="mt-2 line-clamp-2 text-body-sm text-foreground/90">{profile.bio}</p>
          ) : null}
        </div>
      </header>

      <Link
        to={ROUTES.profileEdit}
        className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
      >
        프로필 편집
      </Link>

      <StatRow
        items={[
          { label: '게시물', value: profile.postCount ?? 0 },
          { label: '팔로워', value: profile.followerCount ?? 0 },
          { label: '팔로잉', value: profile.followingCount ?? 0 },
        ]}
      />

      <div className="space-y-2">
        <SectionHeader title="내 활동" />
        <MenuList aria-label="내 활동">
          <MenuRow label="프로필 편집" icon={UserPen} to={ROUTES.profileEdit} />
          <MenuRow label="아바타 설정" icon={UserCircle} to={ROUTES.avatar} />
          <MenuRow label="친구" icon={Users} to={ROUTES.friends} />
          <MenuRow label="알림" icon={Bell} to={ROUTES.notifications} />
        </MenuList>
      </div>

      <div className="space-y-2">
        <SectionHeader title="앱" />
        <MenuList aria-label="앱 설정">
          <MenuRow label="설정" icon={Settings} to={ROUTES.settings} />
        </MenuList>
      </div>
    </section>
  )
}
