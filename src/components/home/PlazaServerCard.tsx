import { Check, MapPin, Users } from 'lucide-react'

import { Badge } from '@/components/common/Badge'
import type { PlazaServer, PlazaServerStatus } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

const STATUS_LABEL: Record<PlazaServerStatus, string> = {
  quiet: '여유',
  normal: '보통',
  busy: '혼잡',
  full: '만원',
}

const STATUS_VARIANT: Record<
  PlazaServerStatus,
  'neutral' | 'brand' | 'warning' | 'error'
> = {
  quiet: 'neutral',
  normal: 'brand',
  busy: 'warning',
  full: 'error',
}

type PlazaServerCardProps = {
  server: PlazaServer
  isSelected?: boolean
  onClick?: () => void
}

export function PlazaServerCard({ server, isSelected = false, onClick }: PlazaServerCardProps) {
  const isInteractive = Boolean(onClick)

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-pressed={isSelected || undefined}
      onClick={onClick}
      onKeyDown={
        isInteractive
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
      className={cn(
        'flex gap-3 rounded-xl border p-3 shadow-elevation-xs transition-colors',
        isSelected
          ? 'border-brand/50 bg-brand/5 ring-1 ring-brand/30'
          : 'border-border/70 bg-card',
        isInteractive && 'cursor-pointer hover:bg-muted/40 active:bg-muted/60',
      )}
    >
      <div
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-xl',
          server.accent === 'brand' && 'bg-brand/10 text-brand',
          server.accent === 'info' && 'bg-info/10 text-info',
          server.accent === 'success' && 'bg-success/10 text-success',
          server.accent === 'warning' && 'bg-warning/10 text-warning',
        )}
      >
        <MapPin className="size-5" aria-hidden />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="truncate text-body-md font-semibold text-foreground">
                {server.landmark} 광장
              </h3>
              {server.isRecommended ? (
                <Badge variant="brand" size="sm">
                  추천
                </Badge>
              ) : null}
            </div>
            <p className="text-caption text-muted-foreground">{server.district}</p>
          </div>
          {isSelected ? (
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <Check className="size-3.5" aria-hidden />
            </span>
          ) : null}
        </div>

        <p className="mt-1 line-clamp-2 text-body-sm text-muted-foreground">
          {server.description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant={STATUS_VARIANT[server.status]} size="sm">
            {STATUS_LABEL[server.status]}
          </Badge>
          <span className="inline-flex items-center gap-1 text-caption text-muted-foreground">
            <Users className="size-3" aria-hidden />
            {server.onlineCount}명 접속
          </span>
          {server.friendsHere ? (
            <span className="text-caption text-brand">친구 {server.friendsHere}명</span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
