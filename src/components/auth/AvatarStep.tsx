import { AvatarPresetGrid } from '@/components/auth/AvatarPresetGrid'
import { Button } from '@/components/common/Button'
import { findPreset } from '@/constants/auth'
import type { Gender } from '@/types/auth.types'

type AvatarStepProps = {
  gender: Gender
  nickname: string
  selected: string | null
  onSelect: (key: string | null) => void
  error: string | null
  pending: boolean
  onSubmit: (avatarPreset: string | null) => void
}

export function AvatarStep({
  gender,
  nickname,
  selected,
  onSelect,
  error,
  pending,
  onSubmit,
}: AvatarStepProps) {
  const preview = findPreset(selected)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
      <header className="space-y-2">
        <h1 className="text-title-lg text-foreground">아바타를 골라볼까요?</h1>
        <p className="text-body-md text-muted-foreground">
          지금 안 고르셔도 돼요. 나중에 프로필에서 바꿀 수 있어요.
        </p>
      </header>

      <div className="flex items-center gap-4 rounded-xl border border-border/70 bg-card p-4">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-muted">
          {preview ? (
            <img src={preview.imageUrl} alt="" className="size-full object-cover" />
          ) : (
            <span className="text-title-md font-semibold text-brand">
              {nickname.slice(0, 1) || '?'}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-body-lg font-semibold text-foreground">{nickname}</p>
          <p className="text-body-sm text-muted-foreground">
            {preview ? preview.label : '기본 아바타로 시작해요'}
          </p>
        </div>
      </div>

      <AvatarPresetGrid gender={gender} selected={selected} onSelect={onSelect} />

      {error ? (
        <p role="alert" className="text-body-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="sticky bottom-0 mt-auto space-y-2 bg-background pt-4 pb-1">
        <Button
          type="button"
          variant="brand"
          size="lg"
          fullWidth
          loading={pending}
          onClick={() => onSubmit(selected)}
        >
          {nickname}님으로 시작하기
        </Button>
        <Button
          type="button"
          variant="ghost"
          fullWidth
          disabled={pending}
          onClick={() => onSubmit(null)}
        >
          건너뛰기
        </Button>
      </div>
    </div>
  )
}
