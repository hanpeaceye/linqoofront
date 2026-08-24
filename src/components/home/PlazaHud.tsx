import { Building2, ChevronDown, Coins, Users } from 'lucide-react'

import type { PlazaFloor } from '@/types/plaza.types'

type PlazaHudProps = {
  floor: PlazaFloor
  points: number
  onOpenFloorPicker: () => void
}

/**
 * 광장 상단 HUD.
 * 왼쪽은 "지금 어디에 있는지 + 층 이동"(누를 수 있는 것), 오른쪽은 상태 표시(못 누르는 것)로 위계를 나눈다.
 */
export function PlazaHud({ floor, points, onOpenFloorPicker }: PlazaHudProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-2 px-page-x pt-[calc(var(--header-height)+0.5rem)]">
      <button
        type="button"
        onClick={onOpenFloorPicker}
        className="pointer-events-auto inline-flex min-w-0 items-center gap-2 rounded-full border border-border/50 bg-surface-overlay/95 py-1.5 pr-2.5 pl-1.5 shadow-elevation-sm backdrop-blur-md transition-colors hover:bg-surface-overlay active:bg-muted/60"
        aria-label={`${floor.name} — 다른 층으로 이동`}
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-muted">
          <Building2 className="size-3.5 text-brand" aria-hidden />
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-body-sm font-semibold text-foreground">
            {floor.name}
          </span>
          <span className="block text-caption leading-tight">
            <Users className="mr-0.5 inline size-2.5 align-[-1px]" aria-hidden />
            {floor.onlineCount}명
          </span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      </button>

      <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 rounded-full border border-border/50 bg-surface-overlay/95 px-2.5 py-1.5 shadow-elevation-xs backdrop-blur-md">
        <Coins className="size-3.5 text-warning" aria-hidden />
        <span className="text-body-sm font-semibold tabular-nums text-foreground">
          {points.toLocaleString()}
        </span>
        <span className="sr-only">포인트</span>
      </div>
    </div>
  )
}
