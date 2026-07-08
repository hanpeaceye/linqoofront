import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AuthLayout } from '@/layouts/AuthLayout'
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
      { path: '/rooms/:roomId', element: <RoomDetailPage /> },
      { path: '/room/:roomId', element: <RoomPage /> },
      { path: ROUTES.avatar, element: <AvatarPage /> },
      { path: ROUTES.notifications, element: <NotificationPage /> },
      { path: ROUTES.settings, element: <SettingPage /> },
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
