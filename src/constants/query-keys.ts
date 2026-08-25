export const queryKeys = {
  session: ['auth', 'session'] as const,
  nicknameAvailability: (value: string, exceptUserId = '') =>
    ['auth', 'nickname', value, exceptUserId] as const,
  feed: ['feed'] as const,
  rooms: ['rooms'] as const,
  room: (roomId: string) => ['rooms', roomId] as const,
  roomMessages: (roomId: string) => ['rooms', roomId, 'messages'] as const,
  users: ['users'] as const,
  user: (userId: string) => ['users', userId] as const,
  currentUser: ['users', 'me'] as const,
  avatars: ['avatars'] as const,
  presetAvatars: ['avatars', 'preset'] as const,
  interests: ['interests'] as const,
  notifications: ['notifications'] as const,
  friends: ['friends'] as const,
} as const
