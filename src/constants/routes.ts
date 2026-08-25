export const ROUTES = {
  splash: '/',
  login: '/login',
  onboarding: '/onboarding',
  home: '/home',
  feed: '/feed',
  rooms: '/rooms',
  roomDetail: (roomId: string) => `/rooms/${roomId}` as const,
  room: (roomId: string) => `/room/${roomId}` as const,
  profile: '/profile',
  profileEdit: '/profile/edit',
  avatar: '/profile/avatar',
  friends: '/friends',
  notifications: '/notifications',
  settings: '/settings',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]
