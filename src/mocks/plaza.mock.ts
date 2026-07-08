import { getFriendRelationForUser } from '@/mocks/friends.mock'

export type PlazaFriendStatus = 'friend' | 'pending' | 'stranger'

export type PlazaUser = {
  id: string
  name: string
  x: string
  y: string
  inRoom: boolean
  roomId?: string
  roomTitle?: string
  isSelf?: boolean
  friendStatus: PlazaFriendStatus
  mutualFriendCount?: number
  directChatId?: string
}

const PLAZA_USER_DM_MAP: Record<string, string> = {
  'user-2': 'dm-1',
  'user-3': 'dm-2',
  'user-4': 'dm-3',
}

export function enrichPlazaUser(
  user: Omit<PlazaUser, 'friendStatus' | 'mutualFriendCount' | 'directChatId'>,
): PlazaUser {
  const relation = getFriendRelationForUser(user.id)

  const friendStatus: PlazaFriendStatus =
    relation?.status === 'accepted'
      ? 'friend'
      : relation?.status === 'pending'
        ? 'pending'
        : 'stranger'

  return {
    ...user,
    friendStatus,
    mutualFriendCount: relation?.mutualFriendCount,
    directChatId: friendStatus === 'friend' ? PLAZA_USER_DM_MAP[user.id] : undefined,
  }
}

export function getSelfPlazaUser(x = '50%', y = '42%') {
  return {
    id: 'user-1',
    name: '민지',
    x,
    y,
    inRoom: false,
    isSelf: true,
  } as const
}

const rawPlazaUsers = [
  getSelfPlazaUser(),
  {
    id: 'user-2',
    name: '준호',
    x: '74%',
    y: '26%',
    inRoom: true,
    roomId: 'room-1',
    roomTitle: 'Linkoo 개발자 라운지',
  },
  {
    id: 'user-3',
    name: '서연',
    x: '78%',
    y: '50%',
    inRoom: true,
    roomId: 'room-2',
    roomTitle: '모바일 UX 스터디',
  },
  { id: 'user-4', name: '태훈', x: '26%', y: '54%', inRoom: false },
  { id: 'user-5', name: '하은', x: '24%', y: '32%', inRoom: false },
] as const

export const mockPlazaUsers: PlazaUser[] = rawPlazaUsers.map((user) =>
  'isSelf' in user && user.isSelf
    ? { ...user, friendStatus: 'stranger' as const }
    : enrichPlazaUser(user),
)
