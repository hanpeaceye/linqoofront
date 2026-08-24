import { Avatar } from '@/components/common/Avatar'
import type { PlazaTable, PlazaTableStatus } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

const STATUS_STYLE: Record<PlazaTableStatus, { ring: string; chip: string; label: string }> = {
  open: {
    ring: 'ring-brand/50',
    chip: 'bg-brand text-brand-foreground',
    label: '참여 가능',
  },
  playing: {
    ring: 'ring-success/50',
    chip: 'bg-success text-success-foreground',
    label: '게임 중',
  },
  full: {
    ring: 'ring-border',
    chip: 'bg-muted text-muted-foreground',
    label: '자리 참',
  },
}

type PlazaTableMarkerProps = {
  table: PlazaTable
  onSelect: (table: PlazaTable) => void
}

/**
 * 테이블 = 그룹방 진입점.
 * 앉아 있는 사람의 아바타를 테이블 위에 그려 "참여 중"임이 한눈에 보이게 한다.
 */
export function PlazaTableMarker({ table, onSelect }: PlazaTableMarkerProps) {
  const status = STATUS_STYLE[table.status]
  const seats = Math.min(table.capacity, 4)

  return (
    <button
      type="button"
      onClick={() => onSelect(table)}
      aria-label={`${table.label} · ${table.game} · ${table.occupants.length}/${table.capacity}명 · ${status.label}`}
      className="group flex flex-col items-center gap-1 rounded-2xl p-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span className={cn('rounded-full px-2 py-0.5 text-caption font-semibold', status.chip)}>
        {table.game}
      </span>

      <span className="relative flex h-12 w-24 items-end justify-center">
        {/* 착석 아바타 */}
        <span className="absolute -top-3 flex -space-x-1.5">
          {Array.from({ length: seats }, (_, index) => {
            const occupant = table.occupants[index]
            return occupant ? (
              <Avatar
                key={occupant.id}
                name={occupant.name}
                size="sm"
                className="ring-2 ring-background"
              />
            ) : (
              <span
                key={`empty-${index}`}
                aria-hidden
                className="size-8 rounded-full border-2 border-dashed border-foreground/20 bg-background/40"
              />
            )
          })}
        </span>

        {/* 테이블 상판 */}
        <span
          className={cn(
            'h-7 w-24 rounded-[50%] bg-gradient-to-b from-[oklch(0.72_0.06_60)] to-[oklch(0.58_0.07_50)] shadow-elevation-md ring-2 transition-shadow group-hover:shadow-elevation-lg',
            status.ring,
          )}
        />
        <span
          aria-hidden
          className="absolute -bottom-1 h-2 w-16 rounded-[50%] bg-foreground/20 blur-[3px]"
        />
      </span>

      <span className="rounded-full bg-surface-overlay/90 px-2 py-0.5 text-caption tabular-nums text-foreground backdrop-blur-sm">
        {table.occupants.length}/{table.capacity}
      </span>
    </button>
  )
}
