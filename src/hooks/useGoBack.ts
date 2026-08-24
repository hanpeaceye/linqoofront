import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'

/**
 * 앱 안에서 되돌아갈 기록이 있으면 뒤로 가고, 없으면 대체 경로로 보낸다.
 * 딥링크나 새로고침으로 하위 화면에 바로 진입한 경우 navigate(-1) 은 아무 동작도 하지 않기 때문이다.
 * react-router 가 history.state.idx 로 스택 위치를 관리하므로 그 값으로 판단한다.
 */
export function useGoBack(fallback: string = ROUTES.home) {
  const navigate = useNavigate()

  return useCallback(() => {
    const index = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (index > 0) {
      navigate(-1)
      return
    }
    navigate(fallback, { replace: true })
  }, [fallback, navigate])
}
