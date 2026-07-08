import { Link } from 'react-router-dom'

import { buttonVariants } from '@/components/common/Button'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

export function NotFoundPage() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="text-xl font-semibold text-foreground">페이지를 찾을 수 없습니다</h1>
      <Link to={ROUTES.home} className={cn(buttonVariants({ variant: 'default' }))}>
        홈으로 돌아가기
      </Link>
    </section>
  )
}
