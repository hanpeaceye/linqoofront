import { Check } from 'lucide-react'

import { presetsForGender } from '@/constants/auth'
import type { Gender } from '@/types/auth.types'
import { cn } from '@/utils/cn'

type AvatarPresetGridProps = {
  gender: Gender
  selected: string | null
  /** 이미 선택된 항목을 다시 누르면 null 이 온다(선택 해제). */
  onSelect: (key: string | null) => void
  className?: string
}

/** 가입(AvatarStep)과 프로필 수정이 같은 그리드를 쓴다. */
export function AvatarPresetGrid({ gender, selected, onSelect, className }: AvatarPresetGridProps) {
  return (
    <div role="radiogroup" aria-label="대표 아바타" className={cn('grid grid-cols-2 gap-3', className)}>
      {presetsForGender(gender).map((preset) => {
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
              isSelected ? 'border-brand ring-3 ring-brand/20' : 'border-border/70 hover:border-border',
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
  )
}
