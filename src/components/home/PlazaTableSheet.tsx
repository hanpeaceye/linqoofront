import { Users } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
} from '@/components/common/BottomSheet'
import type { PlazaTable, PlazaTableStatus } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

const STATUS: Record<PlazaTableStatus, { label: string; variant: 'brand' | 'success' | 'neutral' }> = {
  open: { label: '참여 가능', variant: 'brand' },
  playing: { label: '게임 중', variant: 'success' },
  full: { label: '자리 참', variant: 'neutral' },
}

function TableRow({ table, onSelect }: { table: PlazaTable; onSelect: (table: PlazaTable) => void }) {
  const status = STATUS[table.status]
  const isFull = table.status === 'full'

  return (
    <button
      type="button"
      onClick={() => onSelect(table)}
      disabled={isFull}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl border border-border/70 bg-card p-3 text-left transition-colors',
        isFull ? 'opacity-60' : 'hover:bg-muted/40 active:bg-muted/60',
      )}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-muted text-body-sm font-semibold text-brand">
        {table.game.slice(0, 2)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-body-md font-semibold text-foreground">{table.game}</span>
          <Badge variant={status.variant} size="sm">
            {status.label}
          </Badge>
        </span>
        <span className="block truncate text-body-sm text-muted-foreground">{table.label}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1 text-body-sm tabular-nums text-muted-foreground">
        <Users className="size-3.5" aria-hidden />
        {table.occupants.length}/{table.capacity}
      </span>
    </button>
  )
}

type PlazaTableListSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  floorName: string
  tables: PlazaTable[]
  onSelect: (table: PlazaTable) => void
}

/** 이 층의 테이블 목록. 광장에서 직접 누르지 않고도 들어갈 수 있는 경로. */
export function PlazaTableListSheet({
  open,
  onOpenChange,
  floorName,
  tables,
  onSelect,
}: PlazaTableListSheetProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      <BottomSheetContent className="max-h-[72dvh]">
        <BottomSheetHeader>
          <BottomSheetTitle>{floorName} 테이블</BottomSheetTitle>
          <BottomSheetDescription>
            테이블에 앉으면 그룹방에 들어가 게임을 할 수 있어요.
          </BottomSheetDescription>
        </BottomSheetHeader>

        <div className="space-y-2 overflow-y-auto">
          {tables.length === 0 ? (
            <p className="py-8 text-center text-body-sm text-muted-foreground">
              이 층에는 아직 테이블이 없어요.
            </p>
          ) : (
            tables.map((table) => <TableRow key={table.id} table={table} onSelect={onSelect} />)
          )}
        </div>
      </BottomSheetContent>
    </BottomSheet>
  )
}

type PlazaTableSheetProps = {
  table: PlazaTable | null
  onOpenChange: (open: boolean) => void
  onEnter: (table: PlazaTable) => void
}

/** 테이블 하나를 눌렀을 때의 상세 — 누가 앉아 있는지 보고 들어간다. */
export function PlazaTableSheet({ table, onOpenChange, onEnter }: PlazaTableSheetProps) {
  const status = table ? STATUS[table.status] : null
  const emptySeats = table ? table.capacity - table.occupants.length : 0

  return (
    <BottomSheet open={Boolean(table)} onOpenChange={onOpenChange}>
      <BottomSheetContent>
        {table && status ? (
          <>
            <BottomSheetHeader>
              <BottomSheetTitle>
                {table.game}
                <Badge variant={status.variant} size="sm" className="ml-2 align-middle">
                  {status.label}
                </Badge>
              </BottomSheetTitle>
              <BottomSheetDescription>
                {table.label} · 정원 {table.capacity}명
              </BottomSheetDescription>
            </BottomSheetHeader>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-3 rounded-xl bg-muted/40 p-4">
                {table.occupants.length === 0 ? (
                  <p className="text-body-sm text-muted-foreground">
                    아직 아무도 없어요. 첫 번째로 앉아보세요.
                  </p>
                ) : (
                  table.occupants.map((occupant) => (
                    <span key={occupant.id} className="flex flex-col items-center gap-1">
                      <Avatar name={occupant.name} size="md" />
                      <span className="text-caption text-foreground">{occupant.name}</span>
                    </span>
                  ))
                )}
              </div>
              {emptySeats > 0 ? (
                <p className="text-body-sm text-muted-foreground">
                  빈자리 {emptySeats}석 · 들어가면 아바타가 테이블로 이동해요.
                </p>
              ) : null}
            </div>

            <BottomSheetFooter>
              <Button
                variant="brand"
                fullWidth
                disabled={table.status === 'full'}
                onClick={() => onEnter(table)}
              >
                {table.status === 'full' ? '자리가 없어요' : '테이블 앉기'}
              </Button>
            </BottomSheetFooter>
          </>
        ) : null}
      </BottomSheetContent>
    </BottomSheet>
  )
}
