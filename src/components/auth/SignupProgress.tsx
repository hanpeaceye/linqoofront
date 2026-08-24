import { cn } from '@/utils/cn'

type SignupProgressProps = {
  current: number
  total: number
  label: string
}

export function SignupProgress({ current, total, label }: SignupProgressProps) {
  return (
    <div className="space-y-2">
      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current + 1}
        aria-valuetext={label}
      >
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={cn(
              'h-1 flex-1 rounded-full transition-colors',
              index <= current ? 'bg-brand' : 'bg-muted',
            )}
          />
        ))}
      </div>
      <p className="text-caption">
        {current + 1} / {total} · {label}
      </p>
    </div>
  )
}
