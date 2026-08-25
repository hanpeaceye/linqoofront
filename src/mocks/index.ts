import { authDb } from '@/mocks/auth.mock'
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
import { findPreset } from '@/constants/auth'
import type { MessageWithSender } from '@/types/message.types'
import { friendToProfile, toProfile } from '@/utils/profile'

/**
 * 목 서버가 보는 "요청한 사용자". 실제 서버라면 세션에서 꺼낸다.
 *
 * 세션 사용자가 목 데이터(방·친구·알림)에 없는 신규 가입자면 프로토타입이 빈 화면이 되므로
 * 시드 사용자로 대신 본다. 서버가 붙으면 이 보정은 통째로 사라진다.
 */
export function currentUserId(): string {
  const sessionUserId = authDb.currentUser()?.id
  if (sessionUserId && mockUsers.some((user) => user.id === sessionUserId)) return sessionUserId
  return CURRENT_USER_ID
}

export function getUserById(userId: string) {
  return mockUsers.find((user) => user.id === userId)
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

    return {
      ...message,
      senderName: sender?.name ?? '알 수 없음',
      senderHandle: sender?.handle ?? 'unknown',
      senderAvatarUrl: findPreset(sender?.avatarPreset)?.imageUrl,
    }
  })
}

/**
 * 내 프로필. 실제 서버의 GET /users/me 자리.
 * 닉네임·아바타는 세션(가입 때 정한 값)이 원본이고, 팔로워 수 같은 소셜 지표만 목에서 온다.
 * 이 합치기를 화면마다 하면 신원이 갈라지므로 여기서 한 번만 한다.
 */
export function getCurrentUserProfile() {
  const base = toProfile(getUserById(currentUserId()) ?? mockCurrentUser)
  const session = authDb.currentUser()
  if (!session) return base

  return {
    ...base,
    id: session.id,
    name: session.nickname,
    avatarUrl: findPreset(session.avatarPreset)?.imageUrl ?? base.avatarUrl,
  }
}

export function getFriendProfiles(userId = currentUserId()) {
  return getFriendsByUserId(userId).map(friendToProfile)
}

export {
  CURRENT_USER_ID,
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
