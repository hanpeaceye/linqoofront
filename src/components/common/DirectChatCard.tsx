import type { ComponentProps } from 'react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { cn } from '@/utils/cn'
import type { Room } from '@/types/room.types'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type DirectChatCardProps = ComponentProps<'article'> & {
  room: Room
  onClick?: () => void
}

function DirectChatCard({ room, onClick, className, ...props }: DirectChatCardProps) {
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
      <Avatar name={room.title} size="lg" ring="brand" />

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

        {room.lastMessageAt ? (
          <p className="mt-2 text-caption text-muted-foreground">
            {formatRelativeTime(room.lastMessageAt)}
          </p>
        ) : null}
      </div>
    </article>
  )
}

export { DirectChatCard }
export type { DirectChatCardProps }
