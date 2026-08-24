import { Check } from 'lucide-react'

import { Button } from '@/components/common/Button'
import { findPreset, presetsForGender } from '@/constants/auth'
import type { Gender } from '@/types/auth.types'
import { cn } from '@/utils/cn'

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
  const presets = presetsForGender(gender)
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

      <div>
        <div role="radiogroup" aria-label="대표 아바타" className="grid grid-cols-2 gap-3">
          {presets.map((preset) => {
            const isSelected = preset.key === selected
            return (
              <button
                key={preset.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(isSelected ? null : preset.key)}
                className={cn(
                  'relative flex flex-col items-center gap-2 rounded-xl border bg-card p-4 transition-all',
                  'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  isSelected
                    ? 'border-brand ring-3 ring-brand/20'
                    : 'border-border/70 hover:border-border',
                )}
              >
                {isSelected ? (
                  <span
                    aria-hidden
                    className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full bg-brand text-brand-foreground"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : null}
                <img
                  src={preset.imageUrl}
                  alt=""
                  loading="lazy"
                  className="size-20 rounded-full bg-muted object-cover"
                />
                <span className="text-body-sm text-foreground">{preset.label}</span>
              </button>
            )
          })}
        </div>
      </div>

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
