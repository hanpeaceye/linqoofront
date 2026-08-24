import { MockKeyboard } from '@/components/dev/MockKeyboard'
import { Toaster } from '@/components/common/Toast'
import { queryClient } from '@/utils/query-client'
import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
      {/* 데스크톱에서 모바일 키보드 레이아웃을 가늠하기 위한 개발 전용 도구 */}
      {import.meta.env.DEV ? <MockKeyboard /> : null}
    </QueryClientProvider>
  )
}
