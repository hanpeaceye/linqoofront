import { findPreset } from '@/constants/auth'
import { useSession } from '@/hooks/auth/useSession'
import type { Gender } from '@/types/auth.types'

export type CurrentUser = {
  id: string
  nickname: string
  gender: Gender
  avatarUrl?: string
}

/**
 * 화면이 "나" 를 가리킬 때 쓰는 유일한 출처.
 *
 * 목 사용자 상수(CURRENT_USER_ID / mockCurrentUser)를 화면에서 직접 보지 않는다.
 * 그렇게 하면 세션 사용자(가입해서 만들어진 사람)와 목 사용자(민지)라는 서로 다른
 * 두 신원이 한 화면에 섞인다. 목 데이터는 목 사용자의 것이고, "나" 는 언제나 세션이다.
 */
export function useCurrentUser() {
  const { user, isLoading, isAuthenticated } = useSession()

  const currentUser: CurrentUser | null = user
    ? {
        id: user.id,
        nickname: user.nickname,
        gender: user.gender,
        avatarUrl: findPreset(user.avatarPreset)?.imageUrl,
      }
    : null

  return { currentUser, isLoading, isAuthenticated }
}
