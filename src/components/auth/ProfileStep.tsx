import type { FormEvent } from 'react'

import { Button } from '@/components/common/Button'
import { GenderSelect } from '@/components/auth/GenderSelect'
import { NicknameField } from '@/components/auth/NicknameField'
import { useNicknameAvailability } from '@/hooks/auth/useNicknameAvailability'
import type { Gender } from '@/types/auth.types'

type ProfileStepProps = {
  nickname: string
  onNicknameChange: (value: string) => void
  gender: Gender | null
  onGenderChange: (gender: Gender) => void
  error: string | null
  onSubmit: () => void
}

export function ProfileStep({
  nickname,
  onNicknameChange,
  gender,
  onGenderChange,
  error,
  onSubmit,
}: ProfileStepProps) {
  const availability = useNicknameAvailability(nickname)
  const canSubmit = availability.status === 'available' && gender !== null

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (canSubmit) onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
      <header className="space-y-2">
        <h1 className="text-title-lg text-foreground">어떻게 불러드릴까요?</h1>
        <p className="text-body-md text-muted-foreground">
          닉네임과 성별은 광장에서 다른 사람에게 보여요.
        </p>
      </header>

      <NicknameField
        id="signup-nickname"
        value={nickname}
        onChange={onNicknameChange}
        availability={availability}
        autoFocus
      />

      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="text-body-md font-medium text-foreground">성별</span>
          <span className="text-body-sm text-muted-foreground">아바타 선택에 사용해요</span>
        </div>
        <GenderSelect value={gender} onChange={onGenderChange} />
      </div>

      {error ? (
        <p role="alert" className="text-body-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="sticky bottom-0 mt-auto bg-background pt-4 pb-1">
        <Button type="submit" variant="brand" size="lg" fullWidth disabled={!canSubmit}>
          다음
        </Button>
      </div>
    </form>
  )
}
