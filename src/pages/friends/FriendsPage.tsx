import { useMemo, useState } from 'react'
import { UserPlus, Users } from 'lucide-react'

import { PageLoading } from '@/components/common/Loading'
import { ProfileCard } from '@/components/common/ProfileCard'
import { SearchBar } from '@/components/common/SearchBar'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EmptyState } from '@/components/ui/empty-state'
import { useFriendsQuery } from '@/hooks/friends/useFriendsQuery'
import { friendToProfile } from '@/types/index'

export function FriendsPage() {
  const [query, setQuery] = useState('')
  const { data: friends, isLoading, isError } = useFriendsQuery()
  const [following, setFollowing] = useState<Record<string, boolean>>({})

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!friends) return []
    if (!keyword) return friends

    return friends.filter(
      (friend) =>
        friend.name.toLowerCase().includes(keyword) ||
        friend.handle.toLowerCase().includes(keyword),
    )
  }, [friends, query])

  if (isLoading) {
    return <PageLoading label="친구 목록을 불러오는 중..." />
  }

  if (isError || !friends) {
    return (
      <EmptyState
        icon={Users}
        title="친구 목록을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  return (
    <section className="space-y-4 px-page-x py-page-y">
      <SearchBar value={query} onValueChange={setQuery} placeholder="이름 또는 아이디 검색" />

      <SectionHeader
        title="친구"
        description={query ? `‘${query}’ 검색 결과 ${filtered.length}명` : `${friends.length}명`}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={query ? Users : UserPlus}
          className="min-h-[32dvh]"
          title={query ? '검색 결과가 없습니다' : '아직 친구가 없어요'}
          description={
            query
              ? '다른 이름이나 아이디로 검색해 보세요.'
              : '광장에서 만난 사람에게 친구를 신청해보세요.'
          }
        />
      ) : (
        <ul className="space-y-2">
          {filtered.map((friend) => (
            <li key={friend.id}>
              <ProfileCard
                profile={friendToProfile(friend)}
                compact
                isFollowing={following[friend.friendUserId] ?? false}
                onFollow={() =>
                  setFollowing((prev) => ({
                    ...prev,
                    [friend.friendUserId]: !prev[friend.friendUserId],
                  }))
                }
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
