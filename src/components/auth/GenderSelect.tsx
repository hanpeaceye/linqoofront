import { Mars, Venus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { GENDER_LABEL } from '@/constants/auth'
import type { Gender } from '@/types/auth.types'
import { cn } from '@/utils/cn'

const GENDERS: Array<{ value: Gender; icon: LucideIcon }> = [
  { value: 'male', icon: Mars },
  { value: 'female', icon: Venus },
]

type GenderSelectProps = {
  value: Gender | null
  onChange: (gender: Gender) => void
}

/**
 * 성별은 기본값 없이 직접 고르게 한다.
 * 세그먼티드 컨트롤은 항상 하나가 선택된 상태를 전제로 해서 미선택이 어색하므로 선택 카드를 쓴다.
 */
export function GenderSelect({ value, onChange }: GenderSelectProps) {
  return (
    <div role="radiogroup" aria-label="성별" className="grid grid-cols-2 gap-3">
      {GENDERS.map(({ value: gender, icon: Icon }) => {
        const selected = value === gender
        return (
          <button
            key={gender}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(gender)}
            className={cn(
              'flex h-14 items-center justify-center gap-2 rounded-xl border text-body-lg font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              selected
                ? 'border-brand bg-brand-muted text-brand'
                : 'border-border/70 bg-card text-muted-foreground hover:border-border hover:text-foreground',
            )}
          >
            <Icon className="size-5" aria-hidden />
            {GENDER_LABEL[gender]}
          </button>
        )
      })}
    </div>
  )
}
