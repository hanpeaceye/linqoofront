import { Outlet, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Bell, Settings } from 'lucide-react'

import { BottomNavigation } from '@/components/common/BottomNavigation'
import { Header } from '@/components/common/Header'
import { Button } from '@/components/common/Button'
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
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="알림"
              render={<Link to={ROUTES.notifications} />}
            >
              <Bell className="size-5" aria-hidden />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="설정"
              render={<Link to={ROUTES.settings} />}
            >
              <Settings className="size-5" aria-hidden />
            </Button>
          </>
        }
      />
      <main
        className={cn(
          isMetaverseHome
            ? 'relative overflow-hidden'
            : 'overflow-y-auto pb-[var(--nav-height)]',
        )}
      >
        <Outlet />
      </main>
      <BottomNavigation items={BOTTOM_NAV_ITEMS} />
    </div>
  )
}
