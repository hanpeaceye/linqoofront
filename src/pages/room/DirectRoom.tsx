import { Avatar } from '@/components/common/Avatar'
import { RoomChatComposer } from '@/components/room/RoomChatComposer'
import { RoomHeader } from '@/components/room/RoomHeader'
import { RoomMessageList } from '@/components/room/RoomMessageList'
import { useCurrentUser } from '@/hooks/auth/useCurrentUser'
import { useRoomChat } from '@/hooks/messages/useRoomChat'
import { useUserProfileQuery } from '@/hooks/users/useUserProfileQuery'
import type { Room } from '@/types/room.types'

type DirectRoomProps = {
  room: Room
  onLeave: () => void
}

/** 1:1 메신저. 누구와 하는 대화인지가 먼저 보이도록 아바타를 앞세운다. */
export function DirectRoom({ room, onLeave }: DirectRoomProps) {
  const { currentUser } = useCurrentUser()
  const { data: peer } = useUserProfileQuery(room.peerUserId)
  const chat = useRoomChat<HTMLDivElement>(room.id)

  const peerName = peer?.name ?? room.title

  return (
    <section className="flex h-[calc(100dvh-var(--header-height))] flex-col bg-background">
      <RoomHeader
        title={peerName}
        subtitle="1:1 채팅 · 접속 중"
        isLive={room.isLive}
        onLeave={onLeave}
        leading={
          <Avatar
            name={peerName}
            src={peer?.avatarUrl}
            size="lg"
            ring="brand"
            showBadge
            badgeClassName="bg-success"
            className="shrink-0"
          />
        }
      />

      <div
        ref={chat.scroll.ref}
        onScroll={chat.scroll.onScroll}
        className="min-h-0 flex-1 overflow-y-auto px-page-x py-4"
      >
        {/* 대화 시작 지점: 두 사람의 아바타를 마주 세워 상대를 먼저 보이게 한다. */}
        <div className="flex flex-col items-center gap-3 pb-6 text-center">
          <div className="flex items-center">
            <Avatar name={peerName} src={peer?.avatarUrl} size="xl" ring="brand" className="z-10" />
            <Avatar
              name={currentUser?.nickname ?? '나'}
              src={currentUser?.avatarUrl}
              size="lg"
              ring="muted"
              className="-ml-4"
            />
          </div>
          <div>
            <p className="text-title-md font-semibold text-foreground">{peerName}</p>
            <p className="text-body-sm text-muted-foreground">
              {peer?.bio ?? `@${peer?.handle ?? room.title}`}
            </p>
          </div>
          <p className="text-caption text-muted-foreground">
            {chat.messages.length
              ? '여기서부터 대화가 시작됐어요'
              : '첫 메시지를 보내 대화를 시작해보세요'}
          </p>
        </div>

        {chat.messages.length ? (
          <RoomMessageList messages={chat.messages} peerAvatarUrl={peer?.avatarUrl} />
        ) : null}
      </div>

      <RoomChatComposer
        value={chat.draft}
        onValueChange={chat.setDraft}
        onSend={chat.send}
        placeholder={`${peerName}님에게 메시지 보내기...`}
      />
    </section>
  )
}
