import { cn } from '@/utils/cn'

type SwitchProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  'aria-label'?: string
  'aria-labelledby'?: string
  disabled?: boolean
}

export function Switch({ checked, onCheckedChange, disabled = false, ...props }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={props['aria-label']}
      aria-labelledby={props['aria-labelledby']}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        disabled && 'cursor-not-allowed opacity-50',
        checked ? 'bg-brand' : 'bg-muted-foreground/30',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-5 rounded-full bg-background shadow-elevation-sm transition-transform',
          checked ? 'translate-x-[1.375rem]' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

type SwitchRowProps = {
  id: string
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
}

/** MenuList 안에 그대로 넣을 수 있게 MenuRow 와 같은 여백·구분선을 쓴다. */
export function SwitchRow({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled = false,
}: SwitchRowProps) {
  return (
    <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <p id={id} className={cn('text-body-md', disabled ? 'text-muted-foreground' : 'text-foreground')}>
          {label}
        </p>
        {description ? <p className="mt-0.5 text-caption text-muted-foreground">{description}</p> : null}
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-labelledby={id}
      />
    </div>
  )
}
