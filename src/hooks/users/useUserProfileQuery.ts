import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchUserProfile } from '@/services/users/user.service'

/** 상대방 프로필(아바타·핸들·소개). 1:1 채팅방 헤더와 대화 시작 영역에서 쓴다. */
export function useUserProfileQuery(userId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.user(userId ?? ''),
    queryFn: () => fetchUserProfile(userId ?? ''),
    enabled: Boolean(userId),
  })
}
