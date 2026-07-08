import { mockDelay } from '@/mocks/delay'
import { mockAvatars, mockPresetAvatars } from '@/mocks/avatars.mock'
import type { Avatar } from '@/types/avatar.types'

function getAvatarById(avatarId: string) {
  return mockAvatars.find((avatar) => avatar.id === avatarId)
}

export async function fetchAvatars(): Promise<Avatar[]> {
  await mockDelay()
  return mockAvatars
}

export async function fetchPresetAvatars(): Promise<Avatar[]> {
  await mockDelay()
  return mockPresetAvatars
}

export async function fetchAvatarById(avatarId: string): Promise<Avatar | undefined> {
  await mockDelay(200)
  return getAvatarById(avatarId)
}
