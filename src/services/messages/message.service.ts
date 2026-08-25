import { mockDelay } from '@/mocks/delay'
import { getMessagesByRoomId } from '@/mocks/index'
import { appendMessage } from '@/mocks/messages.mock'
import { touchRoomLastMessage } from '@/mocks/rooms.mock'
import type { MessageWithSender } from '@/types/message.types'

export async function fetchMessagesByRoomId(roomId: string): Promise<MessageWithSender[]> {
  await mockDelay()
  return getMessagesByRoomId(roomId)
}

export type SendMessageInput = {
  roomId: string
  senderId: string
  content: string
}

/** 실제 서버의 POST /rooms/:roomId/messages 자리. 방 목록의 마지막 메시지도 함께 갱신한다. */
export async function sendMessage(input: SendMessageInput): Promise<MessageWithSender[]> {
  await mockDelay(150)

  const created = appendMessage({
    id: `msg-${input.roomId}-${Date.now()}`,
    roomId: input.roomId,
    senderId: input.senderId,
    content: input.content,
    type: 'text',
    createdAt: new Date().toISOString(),
  })
  touchRoomLastMessage(created.roomId, created.content, created.createdAt, created.id)

  return getMessagesByRoomId(input.roomId)
}
