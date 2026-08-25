import { Avatar } from '@/components/common/Avatar'
import { useCurrentUser } from '@/hooks/auth/useCurrentUser'
import type { MessageWithSender } from '@/types/message.types'
import { cn } from '@/utils/cn'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type RoomMessageListProps = {
  messages: MessageWithSender[]
  className?: string
  /** 그룹 회의방의 좁은 채팅 패널용 — 아바타는 상대방만, 작게 */
  compact?: boolean
  /** 아직 메시지가 없는 상대의 아바타 보강 (메시지에 아바타가 비어 있을 때 사용) */
  peerAvatarUrl?: string
}

export function RoomMessageList({
  messages,
  className,
  compact = false,
  peerAvatarUrl,
}: RoomMessageListProps) {
  const { currentUser } = useCurrentUser()
  // 내 아바타·이름은 프로필에서 고른 값을 그대로 쓴다.
  const myAvatarUrl = currentUser?.avatarUrl
  const myName = currentUser?.nickname ?? '나'

  const avatarSize = compact ? 'sm' : 'md'
  // 아바타 자리는 항상 비워둬야 연속 메시지의 말풍선이 같은 선에서 시작한다.
  const gutter = compact ? 'w-8' : 'w-10'

  return (
    <ul className={cn('space-y-1', className)}>
      {messages.map((message, index) => {
        const isMine = message.senderId === currentUser?.id
        const isSystem = message.type === 'system'

        if (isSystem) {
          return (
            <li key={message.id} className="flex justify-center py-2">
              <p className="rounded-full bg-muted/50 px-3 py-1 text-caption text-muted-foreground">
                {message.content}
              </p>
            </li>
          )
        }

        const previous = messages[index - 1]
        const next = messages[index + 1]
        // 같은 사람이 연달아 보낸 묶음에서 아바타·이름은 처음에만, 시각은 마지막에만 보여준다.
        const isFirstOfGroup =
          !previous || previous.senderId !== message.senderId || previous.type === 'system'
        const isLastOfGroup =
          !next || next.senderId !== message.senderId || next.type === 'system'

        const showAvatar = isFirstOfGroup && (!compact || !isMine)
        const senderAvatarUrl = isMine
          ? (myAvatarUrl ?? message.senderAvatarUrl)
          : (message.senderAvatarUrl ?? peerAvatarUrl)

        return (
          <li
            key={message.id}
            className={cn(
              'flex items-start gap-2',
              isMine ? 'flex-row-reverse' : 'flex-row',
              isFirstOfGroup && index > 0 && 'pt-3',
            )}
          >
            {compact && isMine ? null : showAvatar ? (
              <Avatar
                name={isMine ? myName : message.senderName}
                src={senderAvatarUrl}
                size={avatarSize}
                ring={isMine ? 'brand' : 'none'}
                className="shrink-0"
              />
            ) : (
              <span aria-hidden className={cn('shrink-0', gutter)} />
            )}

            <div
              className={cn(
                'flex min-w-0 flex-col gap-1',
                compact ? 'max-w-[86%]' : 'max-w-[76%]',
                isMine ? 'items-end' : 'items-start',
              )}
            >
              {!isMine && isFirstOfGroup ? (
                <span className="px-1 text-caption font-medium text-foreground/70">
                  {message.senderName}
                </span>
              ) : null}

              <div
                className={cn(
                  'rounded-2xl text-body-sm leading-relaxed',
                  compact ? 'px-3 py-2' : 'px-3.5 py-2.5',
                  isMine
                    ? 'bg-brand text-brand-foreground'
                    : 'bg-card text-foreground ring-1 ring-border/60',
                  // 아바타가 붙은 쪽 모서리를 깎아 말풍선이 아바타를 향하게 한다.
                  isLastOfGroup && (isMine ? 'rounded-br-md' : 'rounded-bl-md'),
                )}
              >
                {message.content}
              </div>

              {isLastOfGroup ? (
                <span className="px-1 text-caption text-muted-foreground">
                  {formatRelativeTime(message.createdAt)}
                </span>
              ) : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
