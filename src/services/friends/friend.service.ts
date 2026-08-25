import { mockDelay } from '@/mocks/delay'
import {
  enrichFriend,
  getFriendsByUserId,
  mockFriends,
} from '@/mocks/friends.mock'
import { currentUserId } from '@/mocks/index'
import type { FriendWithProfile } from '@/types/friend.types'

export async function fetchFriends(
  userId = currentUserId(),
): Promise<FriendWithProfile[]> {
  await mockDelay()
  return getFriendsByUserId(userId)
}

export async function fetchPendingFriends(
  userId = currentUserId(),
): Promise<FriendWithProfile[]> {
  await mockDelay()
  return mockFriends
    .filter((friend) => friend.userId === userId && friend.status === 'pending')
    .map(enrichFriend)
    .filter((friend): friend is FriendWithProfile => friend !== null)
}
