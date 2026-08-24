import { Outlet, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Bell, Settings } from 'lucide-react'

import { FloatingNavBar } from '@/components/common/FloatingNavBar'
import { Header } from '@/components/common/Header'
import { buttonVariants } from '@/components/common/Button'
import { BOTTOM_NAV_ITEMS } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

export function MainLayout() {
  const { pathname } = useLocation()
  const isMetaverseHome = pathname === ROUTES.home

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header
        logo={<span className="text-title-md font-semibold tracking-tight">Linkoo</span>}
        logoHref={ROUTES.home}
        bordered={!isMetaverseHome}
        className={isMetaverseHome ? 'absolute inset-x-0 top-0 z-30 bg-transparent' : undefined}
        rightSlot={
          <>
            {/* 이동이 목적이므로 button 이 아니라 link 로 둔다 (앵커 시맨틱 유지) */}
            <Link
              to={ROUTES.notifications}
              aria-label="알림"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
            >
              <Bell className="size-5" aria-hidden />
            </Link>
            <Link
              to={ROUTES.settings}
              aria-label="설정"
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
            >
              <Settings className="size-5" aria-hidden />
            </Link>
          </>
        }
      />
      <main
        className={cn(
          isMetaverseHome
            ? 'relative overflow-hidden'
            : 'overflow-y-auto pb-[calc(var(--nav-height)+1rem)]',
        )}
      >
        <Outlet />
      </main>
      {/* 광장은 하단에 채팅바가 있어 HomePage 안에서 직접(absolute) 띄운다 */}
      {isMetaverseHome ? null : <FloatingNavBar items={BOTTOM_NAV_ITEMS} defaultOpen />}
    </div>
  )
}
