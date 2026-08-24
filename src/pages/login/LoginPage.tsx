import { Navigate } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'

/**
 * 로그인과 회원가입은 같은 flow 를 쓴다.
 * 연락처 인증 후 이미 가입된 번호/이메일이면 자동으로 로그인되므로
 * 별도 로그인 화면 없이 온보딩으로 보낸다.
 */
export function LoginPage() {
  return <Navigate to={ROUTES.onboarding} replace />
}
