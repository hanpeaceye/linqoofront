import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { FullscreenLoading } from '@/components/common/Loading'
import { ROUTES } from '@/constants/routes'
import { useSession } from '@/hooks/auth/useSession'

/** 로그인이 필요한 화면 묶음. 세션이 없으면 회원가입 flow 로 보낸다. */
export function RequireAuth() {
  const location = useLocation()
  const { isAuthenticated, isLoading } = useSession()

  if (isLoading) return <FullscreenLoading label="불러오는 중" />
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.onboarding} replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}
