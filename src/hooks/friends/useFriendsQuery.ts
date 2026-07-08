import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchFriends } from '@/services/friends/friend.service'

export function useFriendsQuery() {
  return useQuery({
    queryKey: queryKeys.friends,
    queryFn: () => fetchFriends(),
  })
}
