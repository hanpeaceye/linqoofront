import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchCurrentUserProfile } from '@/services/users/user.service'

export function useCurrentUserProfileQuery() {
  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: fetchCurrentUserProfile,
  })
}
