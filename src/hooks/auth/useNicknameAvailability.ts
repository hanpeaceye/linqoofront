import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { checkNicknameAvailability } from '@/services/auth/auth.service'
import { useIsIdle } from '@/hooks/useIsIdle'
import { checkNickname } from '@/utils/nickname'

const DEBOUNCE_MS = 400
/** 형식 오류는 타이핑을 멈춘 뒤에만 보여준다. */
const FORMAT_ERROR_DELAY_MS = 2000

/**
 * 입력이 멈춘 뒤에만 중복 확인을 보낸다.
 * 형식 오류는 서버를 거치지 않고 즉시 판정한다(불필요한 호출 방지).
 */
export function useNicknameAvailability(value: string, exceptUserId?: string) {
  const [debounced, setDebounced] = useState(value)
  const idle = useIsIdle(value, FORMAT_ERROR_DELAY_MS)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [value])

  const local = checkNickname(debounced)
  // 아직 아무것도 입력하지 않은 상태에서 "2자 이상" 오류를 띄우지 않는다.
  const isEmpty = value.trim().length === 0
  const shouldQuery = local.ok && !isEmpty

  const query = useQuery({
    queryKey: queryKeys.nicknameAvailability(local.ok ? local.key : '', exceptUserId),
    queryFn: () => checkNicknameAvailability(debounced, exceptUserId),
    enabled: shouldQuery,
    staleTime: 1000 * 30,
    retry: false,
  })

  // 입력 중(디바운스 대기 중)에는 이전 결과를 확정된 것처럼 보여주지 않는다.
  const isSettled = debounced === value

  if (isEmpty) {
    return { status: 'idle' as const, message: undefined }
  }

  if (!local.ok) {
    // 2자 미만·문자셋 오류는 입력이 멈추기 전까지 조용히 넘긴다.
    const settled = isSettled && idle
    return {
      status: settled ? ('invalid' as const) : ('idle' as const),
      message: settled ? local.message : undefined,
    }
  }
  if (!isSettled || query.isPending) {
    return { status: 'checking' as const, message: undefined }
  }
  if (query.data?.available) {
    return { status: 'available' as const, message: '사용할 수 있는 닉네임이에요.' }
  }
  return { status: 'taken' as const, message: query.data?.message ?? '사용할 수 없는 닉네임이에요.' }
}

export type NicknameStatus = ReturnType<typeof useNicknameAvailability>['status']
