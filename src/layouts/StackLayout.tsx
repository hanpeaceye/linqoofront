import { Outlet } from 'react-router-dom'

import { Header } from '@/components/common/Header'

export function StackLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header showBack bordered />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
