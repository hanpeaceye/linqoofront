import { LayoutGrid, Plus } from 'lucide-react'

import { cn } from '@/utils/cn'

type PlazaMenuFabProps = {
  tableCount: number
  onOpenTables: () => void
  onCreateTable: () => void
  className?: string
}

/** 광장 우측 하단 액션. 기획서의 "메뉴에서 방 만들기 / 테이블 진입"에 대응한다. */
export function PlazaMenuFab({
  tableCount,
  onOpenTables,
  onCreateTable,
  className,
}: PlazaMenuFabProps) {
  return (
    <div className={cn('pointer-events-auto flex flex-col items-center gap-2', className)}>
      <button
        type="button"
        onClick={onOpenTables}
        aria-label={`이 층의 테이블 ${tableCount}개 보기`}
        className="flex size-11 flex-col items-center justify-center gap-0.5 rounded-2xl border border-border/60 bg-surface-overlay/95 shadow-elevation-md backdrop-blur-md transition-colors hover:bg-surface-overlay active:bg-muted/60"
      >
        <LayoutGrid className="size-4 text-foreground/70" aria-hidden />
        <span className="text-caption font-semibold tabular-nums text-foreground">{tableCount}</span>
      </button>

      <button
        type="button"
        onClick={onCreateTable}
        aria-label="방 만들기"
        className="flex size-13 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-elevation-brand transition-transform active:scale-95"
      >
        <Plus className="size-6" aria-hidden />
      </button>
    </div>
  )
}
