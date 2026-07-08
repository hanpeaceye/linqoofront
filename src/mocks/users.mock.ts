import type { User } from '@/types/user.types'

/** API 연결 전 현재 로그인 사용자 ID */
export const CURRENT_USER_ID = 'user-1'

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'minji@linkoo.app',
    name: '민지',
    handle: 'minji',
    bio: 'Linkoo에서 사람들과 연결되는 경험을 만들고 있어요.',
    avatarId: 'avatar-1',
    interestIds: ['interest-1', 'interest-2', 'interest-5'],
    followerCount: 1280,
    followingCount: 342,
    postCount: 86,
    isVerified: true,
    createdAt: '2025-11-10T09:00:00.000Z',
  },
  {
    id: 'user-2',
    email: 'junho@linkoo.app',
    name: '준호',
    handle: 'junho',
    bio: '프론트엔드 개발자 · React & TypeScript',
    avatarId: 'avatar-2',
    interestIds: ['interest-1', 'interest-2'],
    followerCount: 420,
    followingCount: 180,
    postCount: 34,
    createdAt: '2025-12-01T12:00:00.000Z',
  },
  {
    id: 'user-3',
    email: 'seoyeon@linkoo.app',
    name: '서연',
    handle: 'seoyeon',
    bio: 'UI/UX 디자이너 · 모바일 퍼스트 advocate',
    avatarId: 'avatar-3',
    interestIds: ['interest-2', 'interest-4'],
    followerCount: 890,
    followingCount: 210,
    postCount: 52,
    isVerified: true,
    createdAt: '2025-12-15T08:30:00.000Z',
  },
  {
    id: 'user-4',
    email: 'taehoon@linkoo.app',
    name: '태훈',
    handle: 'taehoon',
    bio: 'Product Builder · 0 to 1',
    avatarId: 'avatar-4',
    interestIds: ['interest-5', 'interest-6'],
    followerCount: 156,
    followingCount: 98,
    postCount: 12,
    createdAt: '2026-01-20T16:00:00.000Z',
  },
]

export const mockCurrentUser = mockUsers[0]
