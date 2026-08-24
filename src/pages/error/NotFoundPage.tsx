import { Link } from 'react-router-dom'

import { buttonVariants } from '@/components/common/Button'
import { Header } from '@/components/common/Header'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header showBack bordered={false} />
      <section className="flex flex-1 flex-col items-center justify-center gap-4 px-page-x pb-16 text-center">
        <p className="text-overline">404</p>
        <h1 className="text-title-lg text-foreground">페이지를 찾을 수 없습니다</h1>
        <p className="text-body-md text-muted-foreground">
          주소가 바뀌었거나 삭제된 페이지일 수 있어요.
        </p>
        <Link
          to={ROUTES.home}
          className={cn(buttonVariants({ variant: 'brand' }), 'mt-2')}
        >
          홈으로 돌아가기
        </Link>
      </section>
    </div>
  )
}
