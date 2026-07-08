import { useState } from 'react'

import { ProfileCard } from '@/components/common/ProfileCard'
import { PageLoading } from '@/components/common/Loading'
import { SearchBar } from '@/components/common/SearchBar'
import { EmptyState } from '@/components/ui/empty-state'
import { friendToProfile } from '@/types/index'
import { useFriendsQuery } from '@/hooks/friends/useFriendsQuery'

export function FriendsPage() {
  const [query, setQuery] = useState('')
  const { data: friends, isLoading, isError } = useFriendsQuery()
  const [following, setFollowing] = useState<Record<string, boolean>>({})

  if (isLoading) {
    return <PageLoading label="친구 목록을 불러오는 중..." />
  }

  if (isError || !friends) {
    return (
      <EmptyState
        title="친구 목록을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  const filteredFriends = friends.filter(
    (friend) =>
      friend.name.toLowerCase().includes(query.toLowerCase()) ||
      friend.handle.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section className="space-y-4 px-page-x py-page-y">
      <SearchBar value={query} onValueChange={setQuery} placeholder="친구 검색" />

      {!filteredFriends.length ? (
        <EmptyState
          title="검색 결과가 없습니다"
          description="다른 이름으로 검색해 보세요."
        />
      ) : (
        filteredFriends.map((friend) => (
          <ProfileCard
            key={friend.id}
            profile={friendToProfile(friend)}
            compact
            isFollowing={following[friend.friendUserId] ?? friend.isFollowing}
            onFollow={() =>
              setFollowing((prev) => ({
                ...prev,
                [friend.friendUserId]: !(prev[friend.friendUserId] ?? friend.isFollowing),
              }))
            }
          />
        ))
      )}
    </section>
  )
}
