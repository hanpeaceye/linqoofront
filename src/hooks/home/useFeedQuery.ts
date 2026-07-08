import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchPosts } from '@/services/home/feed.service'

export function useFeedQuery() {
  return useQuery({
    queryKey: queryKeys.feed,
    queryFn: fetchPosts,
  })
}
