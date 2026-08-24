import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type CheckboxFieldProps = {
  id: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  children: ReactNode
  required?: boolean
  className?: string
}

export function CheckboxField({
  id,
  checked,
  onCheckedChange,
  children,
  required = false,
  className,
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className={cn('flex cursor-pointer items-center gap-3 py-1.5 text-body-md', className)}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
          'peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50',
          checked
            ? 'border-brand bg-brand text-brand-foreground'
            : 'border-border bg-background hover:border-brand/40',
        )}
      >
        {/* 미선택 상태에서는 체크 표시를 그리지 않는다 (이미 동의한 것처럼 보이는 문제) */}
        <Check
          className={cn(
            'size-3 transition-[opacity,transform] duration-150',
            checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
          )}
          strokeWidth={3}
        />
      </span>
      <span className="text-foreground">
        {required ? <span className="mr-1 text-brand">[필수]</span> : null}
        {children}
      </span>
    </label>
  )
}
