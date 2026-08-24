import { Avatar } from '@/components/common/Avatar'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import type { MessageWithSender } from '@/types/message.types'
import { cn } from '@/utils/cn'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type RoomMessageListProps = {
  messages: MessageWithSender[]
  className?: string
  compact?: boolean
}

export function RoomMessageList({
  messages,
  className,
  compact = false,
}: RoomMessageListProps) {
  return (
    <ul className={cn('space-y-3', className)}>
      {messages.map((message) => {
        const isMine = message.senderId === CURRENT_USER_ID
        const isSystem = message.type === 'system'

        if (isSystem) {
          return (
            <li key={message.id} className="flex justify-center">
              <p className="rounded-full bg-muted/50 px-3 py-1 text-caption text-muted-foreground">
                {message.content}
              </p>
            </li>
          )
        }

        return (
          <li
            key={message.id}
            className={cn('flex gap-2', isMine ? 'flex-row-reverse' : 'flex-row')}
          >
            {!isMine ? (
              <Avatar
                name={message.senderName}
                src={message.senderAvatarUrl}
                size="sm"
                className="mt-1 shrink-0"
              />
            ) : null}

            <div
              className={cn(
                'flex flex-col gap-1',
                compact ? 'max-w-[86%]' : 'max-w-[78%]',
                isMine ? 'items-end' : 'items-start',
              )}
            >
              {!isMine ? (
                <span className="px-1 text-caption font-medium text-muted-foreground">
                  {message.senderName}
                </span>
              ) : null}

              <div
                className={cn(
                  'rounded-2xl text-body-sm leading-relaxed',
                  compact ? 'px-3 py-2' : 'px-3.5 py-2.5',
                  isMine
                    ? 'rounded-br-md bg-brand text-brand-foreground'
                    : 'rounded-bl-md bg-card text-foreground ring-1 ring-border/60',
                )}
              >
                {message.content}
              </div>

              <span className="px-1 text-caption text-muted-foreground">
                {formatRelativeTime(message.createdAt)}
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
