import { mockAvatars } from '@/mocks/avatars.mock'
import { mockInterests } from '@/mocks/interests.mock'
import { mockMessages, mockMessagesByRoom } from '@/mocks/messages.mock'
import { mockNotifications } from '@/mocks/notifications.mock'
import { mockRooms } from '@/mocks/rooms.mock'
import { mockUsers, mockCurrentUser, CURRENT_USER_ID } from '@/mocks/users.mock'
import {
  enrichFriend,
  getFriendsByUserId,
  mockFriends,
  mockFriendsWithProfile,
} from '@/mocks/friends.mock'
import type { MessageWithSender } from '@/types/message.types'
import { friendToProfile, toProfile } from '@/types/index'

export function getUserById(userId: string) {
  return mockUsers.find((user) => user.id === userId)
}

export function getAvatarById(avatarId: string) {
  return mockAvatars.find((avatar) => avatar.id === avatarId)
}

export function getAvatarByUserId(userId: string) {
  const user = getUserById(userId)
  if (!user) return undefined
  return getAvatarById(user.avatarId)
}

export function getRoomById(roomId: string) {
  return mockRooms.find((room) => room.id === roomId)
}

export function getInterestById(interestId: string) {
  return mockInterests.find((interest) => interest.id === interestId)
}

export function getMessagesByRoomId(roomId: string): MessageWithSender[] {
  const messages = mockMessagesByRoom[roomId] ?? []

  return messages.map((message) => {
    const sender = getUserById(message.senderId)
    const avatar = sender ? getAvatarById(sender.avatarId) : undefined

    return {
      ...message,
      senderName: sender?.name ?? '알 수 없음',
      senderHandle: sender?.handle ?? 'unknown',
      senderAvatarUrl: avatar?.imageUrl,
    }
  })
}

export function getCurrentUserProfile() {
  const avatar = getAvatarById(mockCurrentUser.avatarId)
  return toProfile(mockCurrentUser, avatar)
}

export function getFriendProfiles(userId = CURRENT_USER_ID) {
  return getFriendsByUserId(userId).map(friendToProfile)
}

export {
  CURRENT_USER_ID,
  mockAvatars,
  mockCurrentUser,
  mockFriends,
  mockFriendsWithProfile,
  mockInterests,
  mockMessages,
  mockMessagesByRoom,
  mockNotifications,
  mockRooms,
  mockUsers,
  enrichFriend,
  getFriendsByUserId,
}
