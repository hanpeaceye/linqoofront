import type { FormEvent } from 'react'
import { AlertCircle, Check, Loader2 } from 'lucide-react'

import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { GenderSelect } from '@/components/auth/GenderSelect'
import { NICKNAME_MAX } from '@/constants/auth'
import { useNicknameAvailability } from '@/hooks/auth/useNicknameAvailability'
import type { Gender } from '@/types/auth.types'
import { cn } from '@/utils/cn'
import { countGraphemes } from '@/utils/nickname'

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

      <div>
        <Input
          id="signup-nickname"
          label="닉네임"
          value={nickname}
          onChange={(event) => onNicknameChange(event.target.value)}
          placeholder="2~12자, 한글·영문·숫자·밑줄"
          autoComplete="nickname"
          maxLength={NICKNAME_MAX * 2}
          aria-describedby="signup-nickname-status"
          autoFocus
        />
        <div className="mt-2 flex items-start justify-between gap-3">
          <p
            id="signup-nickname-status"
            aria-live="polite"
            className={cn(
              'flex items-center gap-1.5 text-body-sm',
              availability.status === 'available' && 'text-success',
              (availability.status === 'invalid' || availability.status === 'taken') &&
                'text-destructive',
              availability.status === 'checking' && 'text-muted-foreground',
            )}
          >
            {availability.status === 'checking' && nickname.length > 0 ? (
              <>
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
                확인 중
              </>
            ) : null}
            {availability.status === 'available' ? (
              <>
                <Check className="size-3.5" aria-hidden />
                {availability.message}
              </>
            ) : null}
            {availability.status === 'invalid' || availability.status === 'taken' ? (
              <>
                <AlertCircle className="size-3.5" aria-hidden />
                {availability.message}
              </>
            ) : null}
          </p>
          <span className="shrink-0 text-body-sm text-muted-foreground tabular-nums">
            {countGraphemes(nickname)} / {NICKNAME_MAX}
          </span>
        </div>
      </div>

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
