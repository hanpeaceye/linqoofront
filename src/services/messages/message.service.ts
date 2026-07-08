import { mockDelay } from '@/mocks/delay'
import { getMessagesByRoomId } from '@/mocks/index'
import type { MessageWithSender } from '@/types/message.types'

export async function fetchMessagesByRoomId(
  roomId: string,
): Promise<MessageWithSender[]> {
  await mockDelay()
  return getMessagesByRoomId(roomId)
}
