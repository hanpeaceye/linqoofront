import { MonitorUp, PhoneOff, Video, Mic, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'

import { RoomChatComposer } from '@/components/room/RoomChatComposer'
import { RoomMessageList } from '@/components/room/RoomMessageList'
import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { EmptyState } from '@/components/ui/empty-state'
import { useRoomMessagesQuery } from '@/hooks/messages/useRoomMessagesQuery'
import { useRoomDetailQuery } from '@/hooks/rooms/useRoomListQuery'
import { ROUTES } from '@/constants/routes'
import { mockCurrentUser } from '@/mocks/users.mock'
import type { MessageWithSender } from '@/types/message.types'
import type { Room } from '@/types/room.types'

type RoomHeaderProps = {
  room: Room
  subtitle: string
  onLeave: () => void
}

function RoomHeader({ room, subtitle, onLeave }: RoomHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/60 px-page-x py-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="truncate text-body-md font-semibold text-foreground">
            {room.title}
          </h1>
          {room.isLive ? <Badge variant="error" size="sm">LIVE</Badge> : null}
        </div>
        <p className="text-caption text-muted-foreground">{subtitle}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="채팅방 나가기"
        onClick={onLeave}
      >
        <PhoneOff className="size-4 text-muted-foreground" aria-hidden />
      </Button>
    </div>
  )
}

type DirectMessengerRoomProps = {
  room: Room
  messages: MessageWithSender[]
  draft: string
  onDraftChange: (value: string) => void
  onSend: () => void
  onLeave: () => void
}

function DirectMessengerRoom({
  room,
  messages,
  draft,
  onDraftChange,
  onSend,
  onLeave,
}: DirectMessengerRoomProps) {
  return (
    <section className="flex h-[calc(100dvh-var(--header-height))] flex-col bg-background">
      <RoomHeader room={room} subtitle="1:1 채팅" onLeave={onLeave} />

      <div className="min-h-0 flex-1 overflow-y-auto px-page-x py-4">
        {messages.length ? (
          <RoomMessageList messages={messages} />
        ) : (
          <p className="py-8 text-center text-body-sm text-muted-foreground">
            아직 메시지가 없어요. 첫 메시지를 내보세요.
          </p>
        )}
      </div>

      <RoomChatComposer
        value={draft}
        onValueChange={onDraftChange}
        onSend={onSend}
        placeholder={`${room.title}님에게 메시지 보내기...`}
      />
    </section>
  )
}

type GroupMeetingRoomProps = {
  room: Room
  messages: MessageWithSender[]
  draft: string
  onDraftChange: (value: string) => void
  onSend: () => void
  onLeave: () => void
}

function GroupMeetingRoom({
  room,
  messages,
  draft,
  onDraftChange,
  onSend,
  onLeave,
}: GroupMeetingRoomProps) {
  const participants = [
    {
      senderId: mockCurrentUser.id,
      senderName: mockCurrentUser.name,
      senderAvatarUrl: undefined,
    },
    ...[...new Map(messages.map((message) => [message.senderId, message])).values()]
      .filter((message) => message.senderId !== mockCurrentUser.id)
      .slice(0, 3),
  ]

  return (
    <section className="flex h-[calc(100dvh-var(--header-height))] flex-col bg-background">
      <RoomHeader
        room={room}
        subtitle={`${room.memberCount.toLocaleString()}명 참여 중 · 화면공유`}
        onLeave={onLeave}
      />

      <div className="min-h-0 flex-1 overflow-y-auto px-page-x py-3">
        <div className="space-y-3">
          <section
            aria-label="화면 공유"
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-foreground text-background shadow-elevation-sm"
          >
            <div className="aspect-[16/10] p-4">
              <div className="flex h-full flex-col justify-between rounded-xl border border-background/15 bg-background/10 p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral" size="sm" className="bg-background/15 text-background">
                    화면 공유 중
                  </Badge>
                  <span className="text-caption text-background/70">Linkoo Demo</span>
                </div>
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-background/15">
                    <MonitorUp className="size-7" aria-hidden />
                  </div>
                  <div>
                    <p className="text-body-md font-semibold">프로덕트 화면 공유</p>
                    <p className="text-caption text-background/70">
                      {room.title}에서 함께 보고 있어요
                    </p>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-background/15">
                  <div className="h-full w-2/3 rounded-full bg-brand" />
                </div>
              </div>
            </div>
          </section>

          <section aria-label="참가자" className="grid grid-cols-2 gap-2">
            {participants.map((participant, index) => (
              <div
                key={`${participant.senderId}-${index}`}
                className="relative flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl bg-muted/50 p-3"
              >
                <Avatar
                  name={participant.senderName}
                  src={participant.senderAvatarUrl}
                  size="md"
                />
                <span className="max-w-full truncate text-body-sm font-medium text-foreground">
                  {participant.senderName}
                </span>
                {index === 0 ? (
                  <Badge variant="brand" size="sm" className="absolute top-2 left-2">
                    나
                  </Badge>
                ) : null}
              </div>
            ))}
          </section>

          <div className="flex items-center justify-center gap-3 rounded-2xl bg-muted/35 px-4 py-3">
            <Button type="button" variant="secondary" size="icon-sm" aria-label="마이크">
              <Mic className="size-4" aria-hidden />
            </Button>
            <Button type="button" variant="secondary" size="icon-sm" aria-label="비디오">
              <Video className="size-4" aria-hidden />
            </Button>
            <Button type="button" variant="secondary" size="icon-sm" aria-label="참가자">
              <Users className="size-4" aria-hidden />
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="icon-sm"
              aria-label="채팅방 나가기"
              onClick={onLeave}
            >
              <PhoneOff className="size-4" aria-hidden />
            </Button>
          </div>

          <section
            aria-label="그룹 채팅"
            className="rounded-2xl border border-border/70 bg-card/50"
          >
            <div className="border-b border-border/60 px-3 py-2">
              <h2 className="text-body-sm font-semibold text-foreground">채팅</h2>
            </div>
            <div className="max-h-52 overflow-y-auto px-3 py-3">
              {messages.length ? (
                <RoomMessageList messages={messages} compact />
              ) : (
                <p className="py-4 text-center text-body-sm text-muted-foreground">
                  아직 메시지가 없어요.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>

      <RoomChatComposer
        value={draft}
        onValueChange={onDraftChange}
        onSend={onSend}
        placeholder="그룹 채팅에 메시지 보내기..."
      />
    </section>
  )
}

export function RoomPage() {
  const { roomId = '' } = useParams()
  const navigate = useNavigate()
  const { data: room, isLoading, isError } = useRoomDetailQuery(roomId)
  const { data: serverMessages } = useRoomMessagesQuery(roomId)
  const [draft, setDraft] = useState('')
  const [localMessages, setLocalMessages] = useState<MessageWithSender[]>([])

  const messages = useMemo(
    () => [...(serverMessages ?? []), ...localMessages],
    [serverMessages, localMessages],
  )

  const handleSend = () => {
    const trimmed = draft.trim()
    if (!trimmed) return

    setLocalMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        roomId,
        senderId: mockCurrentUser.id,
        senderName: mockCurrentUser.name,
        senderHandle: mockCurrentUser.handle,
        content: trimmed,
        type: 'text',
        createdAt: new Date().toISOString(),
      },
    ])
    setDraft('')
  }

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

  const handleLeave = () => {
    navigate(room.chatType === 'direct' ? ROUTES.rooms : ROUTES.roomDetail(room.id))
  }

  if (room.chatType === 'group') {
    return (
      <GroupMeetingRoom
        room={room}
        messages={messages}
        draft={draft}
        onDraftChange={setDraft}
        onSend={handleSend}
        onLeave={handleLeave}
      />
    )
  }

  return (
    <DirectMessengerRoom
      room={room}
      messages={messages}
      draft={draft}
      onDraftChange={setDraft}
      onSend={handleSend}
      onLeave={handleLeave}
    />
  )
}
