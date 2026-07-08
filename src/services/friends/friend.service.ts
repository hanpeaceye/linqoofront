import { mockDelay } from '@/mocks/delay'
import {
  enrichFriend,
  getFriendsByUserId,
  mockFriends,
} from '@/mocks/friends.mock'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import type { FriendWithProfile } from '@/types/friend.types'

export async function fetchFriends(
  userId = CURRENT_USER_ID,
): Promise<FriendWithProfile[]> {
  await mockDelay()
  return getFriendsByUserId(userId)
}

export async function fetchPendingFriends(
  userId = CURRENT_USER_ID,
): Promise<FriendWithProfile[]> {
  await mockDelay()
  return mockFriends
    .filter((friend) => friend.userId === userId && friend.status === 'pending')
    .map(enrichFriend)
    .filter((friend): friend is FriendWithProfile => friend !== null)
}
