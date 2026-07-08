import { DoorOpen, MessageSquarePlus } from 'lucide-react'

import { cn } from '@/utils/cn'

type PlazaRoomFabGroupProps = {
  activeRoomCount: number
  onOpenRooms: () => void
  onCreateRoom: () => void
  className?: string
}

export function PlazaRoomFabGroup({
  activeRoomCount,
  onOpenRooms,
  onCreateRoom,
  className,
}: PlazaRoomFabGroupProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center overflow-hidden rounded-2xl border border-border/60 bg-surface-overlay/95 shadow-elevation-lg backdrop-blur-md',
        className,
      )}
    >
      <button
        type="button"
        onClick={onOpenRooms}
        className="flex size-11 flex-col items-center justify-center gap-0.5 transition-colors hover:bg-muted/40 active:bg-muted/60"
        aria-label={`대화방 ${activeRoomCount}개`}
      >
        <DoorOpen className="size-4 text-success" aria-hidden />
        <span className="text-caption font-semibold text-foreground">{activeRoomCount}</span>
      </button>

      <div className="h-px w-8 bg-border/60" role="separator" />

      <button
        type="button"
        onClick={onCreateRoom}
        className="flex size-11 items-center justify-center text-brand transition-colors hover:bg-muted/40 active:bg-muted/60"
        aria-label="채팅방 만들기"
      >
        <MessageSquarePlus className="size-5" aria-hidden />
      </button>
    </div>
  )
}
