import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { AvatarPresetGrid } from '@/components/auth/AvatarPresetGrid'
import { GenderSelect } from '@/components/auth/GenderSelect'
import { NicknameField } from '@/components/auth/NicknameField'
import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { SectionHeader } from '@/components/common/SectionHeader'
import { toast } from '@/components/common/Toast'
import { GENDER_LABEL, findPreset } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useNicknameAvailability } from '@/hooks/auth/useNicknameAvailability'
import { useSession } from '@/hooks/auth/useSession'
import { useUpdateProfile } from '@/hooks/auth/useUpdateProfile'
import { AuthError } from '@/services/auth/auth.service'
import type { AuthUser, Gender } from '@/types/auth.types'

export function ProfileEditPage() {
  const { user, isLoading } = useSession()

  if (isLoading) return <PageLoading label="프로필을 불러오는 중..." />
  // 비로그인은 RequireAuth 가 이미 로그인 화면으로 보낸다.
  if (!user) return null

  // 세션이 준비된 뒤에 폼을 마운트해야 초기값을 한 번에 채울 수 있다.
  return <ProfileEditForm user={user} />
}

function ProfileEditForm({ user }: { user: AuthUser }) {
  const navigate = useNavigate()
  const update = useUpdateProfile()

  const [nickname, setNickname] = useState(user.nickname)
  const [gender, setGender] = useState<Gender>(user.gender)
  const [avatarPreset, setAvatarPreset] = useState<string | null>(user.avatarPreset)
  const [error, setError] = useState<string | null>(null)

  // 자기 닉네임은 "이미 사용 중" 으로 잡히면 안 되므로 본인을 중복 검사에서 뺀다.
  const availability = useNicknameAvailability(nickname, user.id)
  const preview = findPreset(avatarPreset)

  const nicknameChanged = nickname.trim() !== user.nickname
  const dirty = nicknameChanged || gender !== user.gender || avatarPreset !== user.avatarPreset
  // 닉네임을 그대로 뒀으면 중복 확인 결과를 기다릴 이유가 없다.
  const nicknameOk = !nicknameChanged || availability.status === 'available'
  const canSubmit = dirty && nicknameOk && !update.isPending

  function handleGenderChange(next: Gender) {
    setGender(next)
    // 아바타 프리셋은 성별로 나뉜다. 성별을 바꾸면 맞지 않는 선택은 비운다.
    setAvatarPreset((prev) => (findPreset(prev)?.gender === next ? prev : null))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSubmit) return

    setError(null)
    update.mutate(
      { nickname, gender, avatarPreset },
      {
        onSuccess: (updated) => {
          toast.success('프로필을 저장했어요', `${updated.nickname}님으로 표시됩니다.`)
          navigate(ROUTES.profile)
        },
        onError: (cause) => {
          setError(
            cause instanceof AuthError
              ? cause.message
              : '저장하지 못했어요. 잠시 후 다시 시도해주세요.',
          )
        },
      },
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 px-page-x py-page-y">
      <div className="flex items-center gap-4 rounded-xl border border-border/70 bg-card p-4">
        <Avatar name={nickname || user.nickname} src={preview?.imageUrl} size="xl" ring="brand" />
        <div className="min-w-0">
          <p className="truncate text-body-lg font-semibold text-foreground">
            {nickname || user.nickname}
          </p>
          <p className="text-body-sm text-muted-foreground">
            {GENDER_LABEL[gender]} · {preview ? preview.label : '기본 아바타'}
          </p>
        </div>
      </div>

      <NicknameField
        id="profile-nickname"
        value={nickname}
        onChange={setNickname}
        availability={availability}
      />

      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="text-body-md font-medium text-foreground">성별</span>
          <span className="text-body-sm text-muted-foreground">아바타 선택에 사용해요</span>
        </div>
        <GenderSelect value={gender} onChange={handleGenderChange} />
      </div>

      <div className="space-y-2">
        <SectionHeader title="대표 아바타" />
        <AvatarPresetGrid gender={gender} selected={avatarPreset} onSelect={setAvatarPreset} />
        <p className="text-caption text-muted-foreground">
          선택된 아바타를 다시 누르면 기본 아바타로 돌아갑니다.
        </p>
      </div>

      {error ? (
        <p role="alert" className="text-body-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          fullWidth
          disabled={update.isPending}
          onClick={() => navigate(-1)}
        >
          취소
        </Button>
        <Button
          type="submit"
          variant="brand"
          fullWidth
          disabled={!canSubmit}
          loading={update.isPending}
        >
          저장
        </Button>
      </div>
    </form>
  )
}
