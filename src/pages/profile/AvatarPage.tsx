import { useEffect, useState } from 'react'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { toast } from '@/components/common/Toast'
import { EmptyState } from '@/components/ui/empty-state'
import { useCurrentUserProfileQuery } from '@/hooks/users/useCurrentUserQuery'
import { usePresetAvatarsQuery } from '@/hooks/avatars/useAvatarsQuery'

export function AvatarPage() {
  const { data: profile } = useCurrentUserProfileQuery()
  const { data: avatars, isLoading, isError } = usePresetAvatarsQuery()
  const [selectedUrl, setSelectedUrl] = useState<string>()

  useEffect(() => {
    if (profile?.avatarUrl && !selectedUrl) {
      setSelectedUrl(profile.avatarUrl)
    }
  }, [profile?.avatarUrl, selectedUrl])

  if (isLoading) {
    return <PageLoading label="아바타 목록을 불러오는 중..." />
  }

  if (isError || !avatars?.length) {
    return (
      <EmptyState
        title="아바타를 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  const allAvatars = [
    ...(profile?.avatarUrl
      ? [{ id: 'current', label: profile.name, imageUrl: profile.avatarUrl }]
      : []),
    ...avatars,
  ]

  return (
    <section className="space-y-6 px-page-x py-page-y">
      <div className="flex flex-col items-center gap-4">
        <Avatar
          name={profile?.name ?? 'User'}
          src={selectedUrl ?? profile?.avatarUrl}
          size="xl"
          ring="brand"
        />
        <p className="text-body-md text-muted-foreground">프로필 아바타를 선택하세요</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {allAvatars.map((avatar) => (
          <button
            key={avatar.id}
            type="button"
            aria-label={`${avatar.label} 아바타 선택`}
            aria-pressed={selectedUrl === avatar.imageUrl}
            onClick={() => setSelectedUrl(avatar.imageUrl)}
            className={`rounded-xl p-2 transition-colors ${
              selectedUrl === avatar.imageUrl
                ? 'bg-brand-muted ring-2 ring-brand'
                : 'bg-muted/40 hover:bg-muted'
            }`}
          >
            <Avatar name={avatar.label} src={avatar.imageUrl} size="md" />
          </button>
        ))}
      </div>

      <Button
        variant="brand"
        fullWidth
        onClick={() => toast.success('아바타가 저장되었습니다')}
      >
        저장
      </Button>
    </section>
  )
}
