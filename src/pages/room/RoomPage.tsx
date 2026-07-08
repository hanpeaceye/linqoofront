import { Mic, MicOff, PhoneOff } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { EmptyState } from '@/components/ui/empty-state'
import { useRoomMessagesQuery } from '@/hooks/messages/useRoomMessagesQuery'
import { useRoomDetailQuery } from '@/hooks/rooms/useRoomListQuery'
import { ROUTES } from '@/constants/routes'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

export function RoomPage() {
  const { roomId = '' } = useParams()
  const navigate = useNavigate()
  const { data: room, isLoading, isError } = useRoomDetailQuery(roomId)
  const { data: messages } = useRoomMessagesQuery(roomId)
  const [muted, setMuted] = useState(false)

  if (isLoading) {
    return <PageLoading label="채팅방에 입장하는 중..." />
  }

  if (isError || !room) {
    return (
      <EmptyState
        title="채팅방에 입장할 수 없습니다"
        description="채팅방 정보를 확인해 주세요."
        action={
          <Button variant="brand" onClick={() => navigate(ROUTES.rooms)}>
            채팅방 목록으로
          </Button>
        }
      />
    )
  }

  const participants = messages
    ? [...new Map(messages.map((msg) => [msg.senderId, msg])).values()]
    : []

  return (
    <section className="flex min-h-[calc(100dvh-var(--header-height))] flex-col px-page-x py-page-y">
      <div className="mb-6 space-y-2 text-center">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-title-md text-foreground">{room.title}</h1>
          {room.isLive ? <Badge variant="error">LIVE</Badge> : null}
        </div>
        <p className="text-body-sm text-muted-foreground">
          {room.memberCount.toLocaleString()}명 참여 중
        </p>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        {participants.slice(0, 4).map((participant) => (
          <div
            key={participant.senderId}
            className="flex flex-col items-center gap-2 rounded-xl bg-muted/40 p-4"
          >
            <Avatar
              name={participant.senderName}
              src={participant.senderAvatarUrl}
              size="lg"
            />
            <span className="text-body-sm font-medium text-foreground">
              {participant.senderName}
            </span>
          </div>
        ))}
      </div>

      {messages?.length ? (
        <ul className="mb-4 flex-1 space-y-3 overflow-y-auto">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`rounded-xl px-3 py-2 ${
                message.type === 'system'
                  ? 'bg-muted/30 text-center text-body-sm text-muted-foreground'
                  : 'bg-card'
              }`}
            >
              {message.type !== 'system' ? (
                <p className="text-caption text-muted-foreground">
                  {message.senderName} · {formatRelativeTime(message.createdAt)}
                </p>
              ) : null}
              <p className="text-body-md text-foreground">{message.content}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex items-center justify-center gap-3">
        <Button
          type="button"
          variant={muted ? 'destructive' : 'secondary'}
          size="icon-lg"
          aria-label={muted ? '마이크 켜기' : '마이크 끄기'}
          aria-pressed={muted}
          onClick={() => setMuted((prev) => !prev)}
        >
          {muted ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="icon-lg"
          aria-label="채팅방 나가기"
          onClick={() => navigate(ROUTES.roomDetail(room.id))}
        >
          <PhoneOff className="size-5" aria-hidden />
        </Button>
      </div>
    </section>
  )
}
