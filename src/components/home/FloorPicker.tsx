import { Check, Users } from 'lucide-react'

import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
  BottomSheetTitle,
} from '@/components/common/BottomSheet'
import { mockFloors } from '@/mocks/plaza-floors.mock'
import { getTablesByFloor } from '@/mocks/plaza-floors.mock'
import type { PlazaFloorId, PlazaFloorKind } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

const KIND_TONE: Record<PlazaFloorKind, string> = {
  rooftop: 'bg-info/12 text-info',
  indoor: 'bg-brand/12 text-brand',
  basement: 'bg-foreground/10 text-foreground/70',
  outdoor: 'bg-success/12 text-success',
}

type FloorPickerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentFloorId: PlazaFloorId
  onSelect: (floorId: PlazaFloorId) => void
}

/**
 * 엘리베이터 UI.
 * 기획대로 채널은 하나이고 층으로만 공간이 나뉘므로, 목록도 위층이 위에 오도록 세로로 세운다.
 */
export function FloorPicker({ open, onOpenChange, currentFloorId, onSelect }: FloorPickerProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      <BottomSheetContent className="max-h-[78dvh]">
        <BottomSheetHeader>
          <BottomSheetTitle>다른 층으로</BottomSheetTitle>
          <BottomSheetDescription>
            같은 채널 안에서 층만 이동해요. 층마다 사람과 테이블이 달라집니다.
          </BottomSheetDescription>
        </BottomSheetHeader>

        <ul className="space-y-2 overflow-y-auto">
          {mockFloors.map((floor) => {
            const isCurrent = floor.id === currentFloorId
            const tableCount = getTablesByFloor(floor.id).length

            return (
              <li key={floor.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(floor.id)
                    onOpenChange(false)
                  }}
                  aria-current={isCurrent || undefined}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors',
                    isCurrent
                      ? 'border-brand/50 bg-brand/5 ring-1 ring-brand/30'
                      : 'border-border/70 bg-card hover:bg-muted/40 active:bg-muted/60',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-11 shrink-0 items-center justify-center rounded-xl text-body-md font-bold',
                      KIND_TONE[floor.kind],
                    )}
                  >
                    {floor.shortName}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-body-md font-semibold text-foreground">
                      {floor.name}
                    </span>
                    <span className="block truncate text-body-sm text-muted-foreground">
                      {floor.description}
                    </span>
                    <span className="mt-1 flex items-center gap-2 text-caption text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Users className="size-3" aria-hidden />
                        {floor.onlineCount}명
                      </span>
                      <span>테이블 {tableCount}개</span>
                    </span>
                  </span>

                  {isCurrent ? (
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      </BottomSheetContent>
    </BottomSheet>
  )
}
