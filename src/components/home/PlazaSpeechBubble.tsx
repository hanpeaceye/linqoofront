import { cn } from '@/utils/cn'

type PlazaSpeechBubbleProps = {
  text: string
  variant?: 'self' | 'other'
  className?: string
}

export function PlazaSpeechBubble({
  text,
  variant = 'other',
  className,
}: PlazaSpeechBubbleProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute bottom-full left-1/2 z-[3] mb-2 w-max max-w-[min(11rem,calc(100vw-4rem))] -translate-x-1/2 animate-in fade-in-0 zoom-in-95 duration-200',
        className,
      )}
    >
      <div
        className={cn(
          'rounded-2xl px-3 py-1.5 text-body-sm leading-snug shadow-elevation-md backdrop-blur-sm',
          variant === 'self'
            ? 'rounded-bl-sm bg-brand text-brand-foreground'
            : 'rounded-br-sm border border-border/60 bg-surface-overlay/95 text-foreground',
        )}
      >
        <p className="line-clamp-3 break-words">{text}</p>
      </div>
      <span
        aria-hidden
        className={cn(
          'absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45',
          variant === 'self' ? 'bg-brand' : 'border-r border-b border-border/60 bg-surface-overlay/95',
        )}
      />
    </div>
  )
}
