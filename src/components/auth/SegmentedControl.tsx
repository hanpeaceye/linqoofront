import { useState } from 'react'
import { Clock3 } from 'lucide-react'
import type { ReactNode } from 'react'

import { HintBubble } from '@/components/common/HintBubble'
import { cn } from '@/utils/cn'

export type SegmentedOption<T extends string> = {
  value: T
  label: string
  icon?: ReactNode
  /** 아직 열리지 않은 항목. 선택되지 않는다. */
  disabled?: boolean
  /** 라벨 옆 작은 안내 문구 (예: 준비중) */
  badge?: string
  /** 비활성 항목을 눌렀을 때 탭 아래에 펼쳐질 안내 */
  hint?: string
}

type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[]
  /** null 이면 아무것도 선택되지 않은 상태 */
  value: T | null
  onChange: (value: T) => void
  'aria-label': string
  className?: string
}

/** 휴대폰/이메일, 남자/여자처럼 2~3개 중 하나를 고르는 토글. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
  ...props
}: SegmentedControlProps<T>) {
  const [hintFor, setHintFor] = useState<T | null>(null)
  const [hintNonce, setHintNonce] = useState(0)
  const hintIndex = options.findIndex((option) => option.value === hintFor)
  const hintText = hintIndex >= 0 ? options[hintIndex]?.hint : undefined

  function handleSelect(option: SegmentedOption<T>) {
    if (!option.disabled) {
      setHintFor(null)
      onChange(option.value)
      return
    }
    if (!option.hint) return
    // 이미 열려 있으면 닫았다 열지 않고 자동 닫힘 타이머만 되감는다.
    setHintFor(option.value)
    setHintNonce((nonce) => nonce + 1)
  }

  return (
    <div className={className}>
      <div
        role="radiogroup"
        aria-label={props['aria-label']}
        className="flex gap-1 rounded-full bg-muted p-1"
      >
        {options.map((option) => {
          const selected = option.value === value
          // disabled 속성 대신 aria-disabled 를 쓴다. 눌렀을 때 안내를 띄워야 하므로.
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-disabled={option.disabled || undefined}
              onClick={() => handleSelect(option)}
              className={cn(
                'flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full text-body-md font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                option.disabled
                  ? 'cursor-not-allowed text-muted-foreground/50'
                  : selected
                    ? 'bg-background text-foreground shadow-elevation-xs'
                    : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {option.icon}
              {option.label}
              {option.badge ? (
                <span className="rounded-full bg-foreground/8 px-1.5 py-0.5 text-caption leading-none text-muted-foreground/70">
                  {option.badge}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <HintBubble
        open={Boolean(hintText)}
        onClose={() => setHintFor(null)}
        resetKey={hintNonce}
        icon={<Clock3 className="size-4" aria-hidden />}
        caretAt={hintIndex >= 0 ? (hintIndex + 0.5) / options.length : undefined}
      >
        {hintText}
      </HintBubble>
    </div>
  )
}
