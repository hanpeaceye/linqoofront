import { useState } from 'react'

import { AvatarPresetGrid } from '@/components/auth/AvatarPresetGrid'
import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { toast } from '@/components/common/Toast'
import { findPreset } from '@/constants/auth'
import { useSession } from '@/hooks/auth/useSession'
import { useUpdateProfile } from '@/hooks/auth/useUpdateProfile'
import type { AuthUser } from '@/types/auth.types'

/**
 * 아바타만 빠르게 바꾸는 화면.
 * 닉네임·성별까지 함께 고치는 건 프로필 편집(ROUTES.profileEdit)에서 한다.
 */
export function AvatarPage() {
  const { user, isLoading } = useSession()

  if (isLoading) return <PageLoading label="프로필을 불러오는 중..." />
  if (!user) return null

  return <AvatarPicker user={user} />
}

function AvatarPicker({ user }: { user: AuthUser }) {
  const update = useUpdateProfile()
  const [selected, setSelected] = useState<string | null>(user.avatarPreset)
  const preview = findPreset(selected)
  const dirty = selected !== user.avatarPreset

  function handleSave() {
    update.mutate(
      { nickname: user.nickname, gender: user.gender, avatarPreset: selected },
      {
        onSuccess: () => toast.success('아바타를 저장했어요'),
        onError: () => toast.error('저장하지 못했어요', '잠시 후 다시 시도해주세요.'),
      },
    )
  }

  return (
    <section className="space-y-6 px-page-x py-page-y">
      <div className="flex flex-col items-center gap-3">
        <Avatar name={user.nickname} src={preview?.imageUrl} size="xl" ring="brand" />
        <p className="text-body-md text-muted-foreground">
          {preview ? preview.label : '기본 아바타로 표시됩니다'}
        </p>
      </div>

      <AvatarPresetGrid gender={user.gender} selected={selected} onSelect={setSelected} />

      <Button
        type="button"
        variant="brand"
        fullWidth
        disabled={!dirty}
        loading={update.isPending}
        onClick={handleSave}
      >
        저장
      </Button>
    </section>
  )
}
