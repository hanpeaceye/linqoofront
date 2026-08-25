import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { updateProfile } from '@/services/auth/auth.service'

/** 프로필 수정. 성공하면 세션 캐시를 바로 갈아끼워 헤더·프로필이 즉시 반영된다. */
export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.session, user)
      queryClient.invalidateQueries({ queryKey: queryKeys.currentUser })
    },
  })
}
