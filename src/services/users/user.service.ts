import { mockDelay } from '@/mocks/delay'
import {
  getAvatarById,
  getCurrentUserProfile,
  getUserById,
  mockCurrentUser,
  mockUsers,
} from '@/mocks/index'
import type { Profile } from '@/types/profile.types'
import type { User } from '@/types/user.types'
import { toProfile } from '@/types/index'

export async function fetchUsers(): Promise<User[]> {
  await mockDelay()
  return mockUsers
}

export async function fetchUserById(userId: string): Promise<User | undefined> {
  await mockDelay(200)
  return getUserById(userId)
}

export async function fetchCurrentUser(): Promise<User> {
  await mockDelay(200)
  return mockCurrentUser
}

export async function fetchCurrentUserProfile(): Promise<Profile> {
  await mockDelay(200)
  return getCurrentUserProfile()
}

export async function fetchUserProfile(userId: string): Promise<Profile | undefined> {
  await mockDelay(200)
  const user = getUserById(userId)
  if (!user) return undefined
  const avatar = getAvatarById(user.avatarId)
  return toProfile(user, avatar)
}
