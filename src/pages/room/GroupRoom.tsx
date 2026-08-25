import { Mic, MonitorUp, PhoneOff, Users, Video } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { RoomChatComposer } from '@/components/room/RoomChatComposer'
import { RoomHeader } from '@/components/room/RoomHeader'
import { RoomMessageList } from '@/components/room/RoomMessageList'
import { useCurrentUser } from '@/hooks/auth/useCurrentUser'
import { useRoomChat } from '@/hooks/messages/useRoomChat'
import type { MessageWithSender } from '@/types/message.types'
import type { Room } from '@/types/room.types'

type GroupRoomProps = {
  room: Room
  onLeave: () => void
}

type Participant = {
  id: string
  name: string
  avatarUrl?: string
  isMe?: boolean
}

/** 대화에 등장한 사람들로 참가자 타일을 만든다 (참가자 API 가 붙기 전까지). */
function toParticipants(
  messages: MessageWithSender[],
  me: { id: string; nickname: string; avatarUrl?: string } | null,
): Participant[] {
  const others = [...new Map(messages.map((message) => [message.senderId, message])).values()]
    .filter((message) => message.senderId !== me?.id)
    .slice(0, 3)
    .map((message) => ({
      id: message.senderId,
      name: message.senderName,
      avatarUrl: message.senderAvatarUrl,
    }))

  if (!me) return others
  return [{ id: me.id, name: me.nickname, avatarUrl: me.avatarUrl, isMe: true }, ...others]
}

/** 그룹 회의방. 화면 공유·참가자·컨트롤바 아래에 채팅 패널이 붙는다. */
export function GroupRoom({ room, onLeave }: GroupRoomProps) {
  const { currentUser } = useCurrentUser()
  const chat = useRoomChat<HTMLDivElement>(room.id)
  const participants = toParticipants(chat.messages, currentUser)

  return (
    <section className="flex h-[calc(100dvh-var(--header-height))] flex-col bg-background">
      <RoomHeader
        title={room.title}
        subtitle={`${room.memberCount.toLocaleString()}명 참여 중 · 화면공유`}
        isLive={room.isLive}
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
            {participants.map((participant) => (
              <div
                key={participant.id}
                className="relative flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl bg-muted/50 p-3"
              >
                <Avatar
                  name={participant.name}
                  src={participant.avatarUrl}
                  size="md"
                  ring={participant.isMe ? 'brand' : 'none'}
                />
                <span className="max-w-full truncate text-body-sm font-medium text-foreground">
                  {participant.name}
                </span>
                {participant.isMe ? (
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

          <section aria-label="그룹 채팅" className="rounded-2xl border border-border/70 bg-card/50">
            <div className="border-b border-border/60 px-3 py-2">
              <h2 className="text-body-sm font-semibold text-foreground">채팅</h2>
            </div>
            <div
              ref={chat.scroll.ref}
              onScroll={chat.scroll.onScroll}
              className="max-h-52 overflow-y-auto px-3 py-3"
            >
              {chat.messages.length ? (
                <RoomMessageList messages={chat.messages} compact />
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
        value={chat.draft}
        onValueChange={chat.setDraft}
        onSend={chat.send}
        placeholder="그룹 채팅에 메시지 보내기..."
      />
    </section>
  )
}
