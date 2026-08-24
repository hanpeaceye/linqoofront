import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { LoadingDots } from '@/components/common/Loading'
import { ROUTES } from '@/constants/routes'
import { useSession } from '@/hooks/auth/useSession'

/** 브랜드 노출 최소 시간. 세션 확인이 더 빨라도 이 시간만큼은 보여준다. */
const MIN_SPLASH_MS = 900

export function SplashPage() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading } = useSession()
  const [minimumElapsed, setMinimumElapsed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumElapsed(true), MIN_SPLASH_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading || !minimumElapsed) return
    navigate(isAuthenticated ? ROUTES.home : ROUTES.onboarding, { replace: true })
  }, [isAuthenticated, isLoading, minimumElapsed, navigate])

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center gap-4 px-page-x">
      <div className="flex size-20 items-center justify-center rounded-3xl bg-brand-muted text-brand shadow-elevation-brand">
        <span className="text-display">L</span>
      </div>
      <h1 className="text-display text-foreground">Linkoo</h1>
      <p className="text-body-sm text-muted-foreground">링크로 연결되는 SNS</p>
      <LoadingDots className="mt-8" />
    </section>
  )
}
