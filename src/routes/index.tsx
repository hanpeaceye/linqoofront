import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AuthLayout } from '@/layouts/AuthLayout'
import { RequireAuth } from '@/routes/RequireAuth'
import { MainLayout } from '@/layouts/MainLayout'
import { StackLayout } from '@/layouts/StackLayout'
import { ROUTES } from '@/constants/routes'
import { NotFoundPage } from '@/pages/error/NotFoundPage'
import { FeedPage } from '@/pages/feed/FeedPage'
import { FriendsPage } from '@/pages/friends/FriendsPage'
import { HomePage } from '@/pages/home/HomePage'
import { LoginPage } from '@/pages/login/LoginPage'
import { NotificationPage } from '@/pages/notifications/NotificationPage'
import { OnboardingPage } from '@/pages/onboarding/OnboardingPage'
import { AvatarPage } from '@/pages/profile/AvatarPage'
import { ProfileEditPage } from '@/pages/profile/ProfileEditPage'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { RoomPage } from '@/pages/room/RoomPage'
import { RoomDetailPage } from '@/pages/rooms/RoomDetailPage'
import { RoomListPage } from '@/pages/rooms/RoomListPage'
import { SettingPage } from '@/pages/settings/SettingPage'
import { SplashPage } from '@/pages/splash/SplashPage'

export const router = createBrowserRouter([
  {
    path: ROUTES.splash,
    element: <SplashPage />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.login, element: <LoginPage /> },
      { path: ROUTES.onboarding, element: <OnboardingPage /> },
    ],
  },
  {
    // 로그인이 필요한 화면 묶음
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: ROUTES.home, element: <HomePage /> },
          { path: ROUTES.feed, element: <FeedPage /> },
          { path: ROUTES.rooms, element: <RoomListPage /> },
          { path: ROUTES.friends, element: <FriendsPage /> },
          { path: ROUTES.profile, element: <ProfilePage /> },
        ],
      },
      {
        element: <StackLayout />,
        children: [
          { path: '/rooms/:roomId', element: <RoomDetailPage />, handle: { title: '채팅방' } },
          {
            path: ROUTES.profileEdit,
            element: <ProfileEditPage />,
            handle: { title: '프로필 편집' },
          },
          { path: ROUTES.avatar, element: <AvatarPage />, handle: { title: '아바타 설정' } },
          { path: ROUTES.notifications, element: <NotificationPage />, handle: { title: '알림' } },
          { path: ROUTES.settings, element: <SettingPage />, handle: { title: '설정' } },
        ],
      },
      // 대화방은 자체 헤더(제목·나가기)를 갖고 있어 StackLayout 헤더와 겹친다.
      { path: '/room/:roomId', element: <RoomPage /> },
    ],
  },
  {
    path: '/explore',
    element: <Navigate to={ROUTES.rooms} replace />,
  },
  {
    path: '/create',
    element: <Navigate to={ROUTES.feed} replace />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

export { ROUTES }
