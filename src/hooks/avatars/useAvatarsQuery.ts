import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchPresetAvatars } from '@/services/avatars/avatar.service'

export function usePresetAvatarsQuery() {
  return useQuery({
    queryKey: queryKeys.presetAvatars,
    queryFn: fetchPresetAvatars,
  })
}
