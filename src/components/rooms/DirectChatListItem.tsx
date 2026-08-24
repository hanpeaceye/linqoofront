import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import type { Room } from '@/types/room.types'
import { cn } from '@/utils/cn'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type DirectChatListItemProps = {
  room: Room
  onClick?: () => void
  className?: string
}

export function DirectChatListItem({ room, onClick, className }: DirectChatListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 border-b border-border/50 px-1 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/30 active:bg-muted/50',
        className,
      )}
    >
      <Avatar name={room.title} size="md" ring="brand" className="shrink-0" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-body-md font-medium text-foreground">
            {room.title}
          </span>
          {room.lastMessageAt ? (
            <span className="shrink-0 text-caption text-muted-foreground">
              {formatRelativeTime(room.lastMessageAt)}
            </span>
          ) : null}
        </div>

        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="truncate text-body-sm text-muted-foreground">
            {room.lastMessage ?? '대화를 시작해 보세요'}
          </p>
          {room.unreadCount ? (
            <Badge variant="brand" size="sm" className="shrink-0">
              {room.unreadCount > 99 ? '99+' : room.unreadCount}
            </Badge>
          ) : null}
        </div>
      </div>
    </button>
  )
}
