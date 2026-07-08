import type { ComponentProps } from 'react'
import { Users } from 'lucide-react'

import { Badge } from '@/components/common/Badge'
import { cn } from '@/utils/cn'
import type { Room } from '@/types/room.types'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type RoomCardProps = ComponentProps<'article'> & {
  room: Room
  onClick?: () => void
}

function RoomCard({ room, onClick, className, ...props }: RoomCardProps) {
  const isInteractive = Boolean(onClick)

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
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
        'flex gap-3 rounded-xl border border-border/70 bg-card p-3 shadow-elevation-xs transition-colors',
        isInteractive && 'cursor-pointer hover:bg-muted/40 active:bg-muted/60',
        className,
      )}
      {...props}
    >
      <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
        {room.thumbnailUrl ? (
          <img
            src={room.thumbnailUrl}
            alt=""
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-brand">
            <Users className="size-6" aria-hidden />
          </div>
        )}
        {room.isLive ? (
          <Badge
            variant="error"
            size="sm"
            className="absolute bottom-1 left-1 px-1.5 py-0"
          >
            LIVE
          </Badge>
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-body-md font-semibold text-foreground">
            {room.title}
          </h3>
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

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-caption text-muted-foreground">
            {room.memberCount.toLocaleString()}명
          </span>
          {room.lastMessageAt ? (
            <span className="text-caption text-muted-foreground">
              · {formatRelativeTime(room.lastMessageAt)}
            </span>
          ) : null}
          {room.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="neutral" size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  )
}

export { RoomCard }
export type { RoomCardProps }
