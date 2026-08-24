import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchSession, logout } from '@/services/auth/auth.service'

/** 현재 로그인 세션. 비로그인은 에러가 아니라 data === null 이다. */
export function useSession() {
  const query = useQuery({
    queryKey: queryKeys.session,
    queryFn: fetchSession,
    staleTime: 1000 * 60 * 5,
    retry: false,
  })

  return {
    user: query.data ?? null,
    isAuthenticated: Boolean(query.data),
    isLoading: query.isPending,
    refetch: query.refetch,
  }
}

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.session, null)
      queryClient.removeQueries({ queryKey: queryKeys.currentUser })
    },
  })
}
