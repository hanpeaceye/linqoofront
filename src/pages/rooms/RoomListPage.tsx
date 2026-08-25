import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { DirectChatListItem } from '@/components/rooms/DirectChatListItem'
import { JoinedGroupRoomCard } from '@/components/rooms/JoinedGroupRoomCard'
import { MessageCircle, MessagesSquare } from 'lucide-react'

import { RoomCardSkeleton } from '@/components/common/Skeleton'
import { SearchBar } from '@/components/common/SearchBar'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EmptyState } from '@/components/ui/empty-state'
import { ROUTES } from '@/constants/routes'
import { useRoomListQuery } from '@/hooks/rooms/useRoomListQuery'
import { useRoomStore } from '@/store/rooms/room.store'
import type { Room } from '@/types/room.types'

function sortByRecent(rooms: Room[]) {
  return [...rooms].sort((a, b) => {
    const aTime = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0
    const bTime = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0
    return bTime - aTime
  })
}

function matchesQuery(room: Room, query: string) {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return true

  return (
    room.title.toLowerCase().includes(keyword) ||
    room.lastMessage?.toLowerCase().includes(keyword)
  )
}

export function RoomListPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const { joinedGroupRoomId } = useRoomStore()
  const { data, isLoading, isError } = useRoomListQuery()

  const joinedGroupRoom = useMemo(
    () => data?.find((room) => room.id === joinedGroupRoomId && room.chatType === 'group'),
    [data, joinedGroupRoomId],
  )

  const directChats = useMemo(() => {
    const rooms = data ?? []
    return sortByRecent(
      rooms.filter((room) => room.chatType === 'direct' && matchesQuery(room, query)),
    )
  }, [data, query])

  if (isLoading) {
    return (
      <section className="space-y-3 px-page-x py-page-y">
        <div className="h-36 animate-pulse rounded-2xl bg-muted" />
        <div className="h-input w-full animate-pulse rounded-full bg-muted" />
        {Array.from({ length: 3 }).map((_, index) => (
          <RoomCardSkeleton key={index} />
        ))}
      </section>
    )
  }

  if (isError) {
    return (
      <EmptyState
        icon={MessagesSquare}
        title="채팅방 목록을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  return (
    <section aria-label="채팅방 목록" className="px-page-x py-page-y">
      {joinedGroupRoom ? (
        <div className="sticky top-0 z-10 -mx-page-x mb-4 border-b border-border/50 bg-background/95 px-page-x pb-4 backdrop-blur-md">
          <JoinedGroupRoomCard
            room={joinedGroupRoom}
            onClick={() => navigate(ROUTES.room(joinedGroupRoom.id))}
          />
        </div>
      ) : null}

      <div className="space-y-3">
        <SectionHeader title="1:1 채팅" description={`${directChats.length}개`} />

        <SearchBar
          value={query}
          onValueChange={setQuery}
          placeholder="1:1 채팅 검색"
        />

        {directChats.length ? (
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card/40">
            {directChats.map((room) => (
              <DirectChatListItem
                key={room.id}
                room={room}
                onClick={() => navigate(ROUTES.room(room.id))}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={MessageCircle}
            className="min-h-[28dvh]"
            title="1:1 채팅이 없습니다"
            description={
              query
                ? '다른 키워드로 검색해 보세요.'
                : '광장에서 친구를 만나 1:1 채팅을 시작해 보세요.'
            }
          />
        )}
      </div>
    </section>
  )
}
