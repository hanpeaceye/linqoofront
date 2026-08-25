import type { Friend, FriendWithProfile } from '@/types/friend.types'

import { findPreset } from '@/constants/auth'
import { mockUsers } from '@/mocks/users.mock'
import { CURRENT_USER_ID } from '@/mocks/users.mock'

export const mockFriends: Friend[] = [
  {
    id: 'friend-1',
    userId: CURRENT_USER_ID,
    friendUserId: 'user-2',
    status: 'accepted',
    isFollowing: true,
    mutualFriendCount: 5,
    createdAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'friend-2',
    userId: CURRENT_USER_ID,
    friendUserId: 'user-3',
    status: 'accepted',
    isFollowing: true,
    mutualFriendCount: 8,
    createdAt: '2026-02-01T14:00:00.000Z',
  },
  {
    id: 'friend-3',
    userId: CURRENT_USER_ID,
    friendUserId: 'user-4',
    status: 'accepted',
    isFollowing: false,
    mutualFriendCount: 2,
    createdAt: '2026-03-10T09:00:00.000Z',
  },
  {
    id: 'friend-4',
    userId: CURRENT_USER_ID,
    friendUserId: 'user-5',
    status: 'pending',
    isFollowing: false,
    createdAt: '2026-07-01T11:00:00.000Z',
  },
]

function getAvatarUrl(avatarPreset: string) {
  return findPreset(avatarPreset)?.imageUrl
}

export function enrichFriend(friend: Friend): FriendWithProfile | null {
  const user = mockUsers.find((item) => item.id === friend.friendUserId)

  if (!user) {
    if (friend.friendUserId === 'user-5') {
      return {
        ...friend,
        name: '하은',
        handle: 'haeun',
        avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=haeun',
        bio: '새로운 친구 요청',
        followerCount: 42,
        followingCount: 18,
      }
    }
    return null
  }

  return {
    ...friend,
    name: user.name,
    handle: user.handle,
    avatarUrl: getAvatarUrl(user.avatarPreset),
    bio: user.bio,
    followerCount: user.followerCount,
    followingCount: user.followingCount,
    isVerified: user.isVerified,
  }
}

export const mockFriendsWithProfile = mockFriends
  .map(enrichFriend)
  .filter((friend): friend is FriendWithProfile => friend !== null)

export function getFriendRelationForUser(friendUserId: string) {
  return mockFriends.find(
    (friend) => friend.userId === CURRENT_USER_ID && friend.friendUserId === friendUserId,
  )
}

export function getFriendsByUserId(userId: string) {
  return mockFriends
    .filter((friend) => friend.userId === userId && friend.status === 'accepted')
    .map(enrichFriend)
    .filter((friend): friend is FriendWithProfile => friend !== null)
}
