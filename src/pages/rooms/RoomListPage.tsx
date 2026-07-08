import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  DirectChatCard,
  RoomCard,
  RoomCardSkeleton,
  SearchBar,
} from '@/components/common'
import { EmptyState } from '@/components/ui/empty-state'
import { ROUTES } from '@/constants/routes'
import { useRoomListQuery } from '@/hooks/rooms/useRoomListQuery'
import type { RoomChatType } from '@/types/room.types'
import { cn } from '@/utils/cn'

const CHAT_TABS: { key: RoomChatType; label: string }[] = [
  { key: 'direct', label: '1:1 채팅' },
  { key: 'group', label: '그룹 채팅' },
]

export function RoomListPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState<RoomChatType>('direct')
  const { data, isLoading, isError } = useRoomListQuery()

  const filteredChats = data?.filter(
    (room) =>
      room.chatType === activeTab &&
      room.title.toLowerCase().includes(query.toLowerCase()),
  )

  if (isLoading) {
    return (
      <section className="space-y-3 px-page-x py-page-y">
        <div className="flex gap-1 rounded-xl bg-muted p-1">
          {CHAT_TABS.map((tab) => (
            <div key={tab.key} className="h-10 flex-1 animate-pulse rounded-lg bg-background/60" />
          ))}
        </div>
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
        title="채팅방 목록을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  return (
    <section aria-label="채팅방 목록" className="space-y-4 px-page-x py-page-y">
      <div
        role="tablist"
        aria-label="채팅 유형"
        className="flex gap-1 rounded-xl bg-muted p-1"
      >
        {CHAT_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'flex-1 rounded-lg py-2.5 text-body-sm font-medium transition-colors',
              activeTab === tab.key
                ? 'bg-background text-foreground shadow-elevation-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <SearchBar
        value={query}
        onValueChange={setQuery}
        placeholder={activeTab === 'direct' ? '1:1 채팅 검색' : '그룹 채팅방 검색'}
      />

      {!filteredChats?.length ? (
        <EmptyState
          title={
            activeTab === 'direct'
              ? '1:1 채팅이 없습니다'
              : '그룹 채팅방이 없습니다'
          }
          description={
            query
              ? '다른 키워드로 검색해 보세요.'
              : activeTab === 'direct'
                ? '광장에서 친구를 만나 1:1 채팅을 시작해 보세요.'
                : '새 그룹 채팅방을 만들어 보세요.'
          }
        />
      ) : (
        <div role="tabpanel" className="space-y-3">
          {filteredChats.map((room) =>
            room.chatType === 'direct' ? (
              <DirectChatCard
                key={room.id}
                room={room}
                onClick={() => navigate(ROUTES.room(room.id))}
              />
            ) : (
              <RoomCard
                key={room.id}
                room={room}
                onClick={() => navigate(ROUTES.roomDetail(room.id))}
              />
            ),
          )}
        </div>
      )}
    </section>
  )
}
