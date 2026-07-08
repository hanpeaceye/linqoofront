import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { LoadingDots } from '@/components/common/Loading'
import { ROUTES } from '@/constants/routes'

export function SplashPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate(ROUTES.login, { replace: true })
    }, 1800)

    return () => window.clearTimeout(timer)
  }, [navigate])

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
