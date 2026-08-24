import { ChevronRight, Users } from 'lucide-react'

import { Badge } from '@/components/common/Badge'
import type { Room } from '@/types/room.types'
import { cn } from '@/utils/cn'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type JoinedGroupRoomCardProps = {
  room: Room
  onClick?: () => void
  className?: string
}

export function JoinedGroupRoomCard({ room, onClick, className }: JoinedGroupRoomCardProps) {
  return (
    <article
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onClick()
              }
            }
          : undefined
      }
      className={cn(
        'overflow-hidden rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/10 via-card to-card shadow-elevation-sm transition-colors',
        onClick && 'cursor-pointer hover:border-brand/45 active:bg-brand/5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-brand/15 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Badge variant="brand" size="sm" dot>
            참여 중
          </Badge>
          <span className="text-caption font-medium text-muted-foreground">그룹 채팅방</span>
        </div>
        {room.isLive ? <Badge variant="error" size="sm">LIVE</Badge> : null}
      </div>

      <div className="flex gap-3 p-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
          {room.thumbnailUrl ? (
            <img
              src={room.thumbnailUrl}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-brand">
              <Users className="size-7" aria-hidden />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="truncate text-title-md text-foreground">{room.title}</h2>
            {room.unreadCount ? (
              <Badge variant="brand" size="sm">
                {room.unreadCount > 99 ? '99+' : room.unreadCount}
              </Badge>
            ) : null}
          </div>

          {room.lastMessage ? (
            <p className="mt-1 line-clamp-2 text-body-sm text-muted-foreground">
              {room.lastMessage}
            </p>
          ) : null}

          <div className="mt-2 flex flex-wrap items-center gap-2 text-caption text-muted-foreground">
            <span>{room.memberCount.toLocaleString()}명 참여</span>
            {room.lastMessageAt ? (
              <span>· {formatRelativeTime(room.lastMessageAt)}</span>
            ) : null}
          </div>
        </div>

        <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
      </div>
    </article>
  )
}
