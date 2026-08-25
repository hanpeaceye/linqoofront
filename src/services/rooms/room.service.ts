import { mockDelay } from '@/mocks/delay'
import { mockRooms } from '@/mocks/rooms.mock'
import { currentUserId, getRoomById } from '@/mocks/index'
import type { Room } from '@/types/room.types'

export async function fetchRooms(): Promise<Room[]> {
  await mockDelay()
  return mockRooms
}

export async function fetchRoomById(roomId: string): Promise<Room | undefined> {
  await mockDelay(250)
  return getRoomById(roomId)
}

export async function fetchRoomsByUserId(userId: string): Promise<Room[]> {
  await mockDelay()
  return mockRooms.filter((room) => room.memberIds.includes(userId))
}

export async function fetchMyRooms(): Promise<Room[]> {
  return fetchRoomsByUserId(currentUserId())
}
