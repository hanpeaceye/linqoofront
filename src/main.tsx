import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'

import { AppProviders } from '@/layouts/AppProviders'
import { router } from '@/routes'
// 저장된 테마를 첫 렌더 전에 적용한다 (모듈 로드 시점에 루트 클래스를 맞춘다).
import '@/store/ui/theme.store'
import '@/styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
)
