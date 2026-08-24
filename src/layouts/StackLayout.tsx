import { Outlet, useMatches } from 'react-router-dom'

import { Header } from '@/components/common/Header'

type RouteHandle = {
  title?: string
}

/** 하위 화면 공통 껍데기. 제목은 라우트 handle 에서 가져온다. */
export function StackLayout() {
  const matches = useMatches()
  const title = [...matches]
    .reverse()
    .map((match) => (match.handle as RouteHandle | undefined)?.title)
    .find(Boolean)

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header showBack title={title} centered bordered />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
