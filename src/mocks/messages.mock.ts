import type { Message } from '@/types/message.types'

export const mockMessages: Message[] = [
  {
    id: 'msg-1-1',
    roomId: 'room-1',
    senderId: 'user-2',
    content: '오늘 Linkoo 라우터 작업 시작했어요!',
    type: 'text',
    createdAt: '2026-07-02T09:50:00.000Z',
  },
  {
    id: 'msg-1-2',
    roomId: 'room-1',
    senderId: 'user-3',
    content: 'Mock Data 구조도 같이 정리하면 좋겠네요.',
    type: 'text',
    createdAt: '2026-07-02T10:00:00.000Z',
  },
  {
    id: 'msg-1-3',
    roomId: 'room-1',
    senderId: 'user-1',
    content: 'types + mocks 폴더로 분리하는 중입니다 👍',
    type: 'text',
    createdAt: '2026-07-02T10:10:00.000Z',
  },
  {
    id: 'msg-1-4',
    roomId: 'room-1',
    senderId: 'user-4',
    content: '오늘 UI 작업 어디까지 하셨나요?',
    type: 'text',
    createdAt: '2026-07-02T10:20:00.000Z',
  },
  {
    id: 'msg-2-1',
    roomId: 'room-2',
    senderId: 'user-3',
    content: 'Bottom Navigation active state 브랜드 컬러 적용했어요.',
    type: 'text',
    createdAt: '2026-07-02T09:20:00.000Z',
  },
  {
    id: 'msg-2-2',
    roomId: 'room-2',
    senderId: 'user-1',
    content: 'Header + StackLayout 분리도 확인 부탁드려요.',
    type: 'text',
    createdAt: '2026-07-02T09:35:00.000Z',
  },
  {
    id: 'msg-2-3',
    roomId: 'room-2',
    senderId: 'user-3',
    content: '390px 기준 레이아웃 공유드립니다.',
    type: 'text',
    createdAt: '2026-07-02T09:45:00.000Z',
  },
  {
    id: 'msg-3-1',
    roomId: 'room-3',
    senderId: 'user-4',
    content: '10분 뒤 라이브 시작합니다!',
    type: 'system',
    createdAt: '2026-07-02T08:00:00.000Z',
  },
  {
    id: 'msg-3-2',
    roomId: 'room-3',
    senderId: 'user-4',
    content: '곧 라이브가 시작됩니다!',
    type: 'text',
    createdAt: '2026-07-02T08:10:00.000Z',
  },
  {
    id: 'msg-dm-1-1',
    roomId: 'dm-1',
    senderId: 'user-1',
    content: '준호님, 내일 시간 괜찮으세요?',
    type: 'text',
    createdAt: '2026-07-02T11:10:00.000Z',
  },
  {
    id: 'msg-dm-1-2',
    roomId: 'dm-1',
    senderId: 'user-2',
    content: '내일 미팅 가능해요?',
    type: 'text',
    createdAt: '2026-07-02T11:30:00.000Z',
  },
  {
    id: 'msg-dm-2-1',
    roomId: 'dm-2',
    senderId: 'user-3',
    content: '와이어프레임 공유드릴게요!',
    type: 'text',
    createdAt: '2026-07-02T10:05:00.000Z',
  },
  {
    id: 'msg-dm-3-1',
    roomId: 'dm-3',
    senderId: 'user-4',
    content: '좋아요, 그때 봬요 👋',
    type: 'text',
    createdAt: '2026-07-01T18:20:00.000Z',
  },
]

export const mockMessagesByRoom = mockMessages.reduce<Record<string, Message[]>>(
  (acc, message) => {
    if (!acc[message.roomId]) acc[message.roomId] = []
    acc[message.roomId].push(message)
    return acc
  },
  {},
)

/**
 * 보낸 메시지를 목 저장소에 쌓는다.
 * 서버가 붙기 전까지 "전송 결과가 어디에 남는가" 를 화면 로컬 state 가 아니라
 * 이 목 저장소 한 곳으로 모아둔다 (방을 나갔다 와도 남고, 방 목록의 마지막 메시지와도 맞는다).
 */
export function appendMessage(message: Message): Message {
  mockMessages.push(message)
  const room = mockMessagesByRoom[message.roomId]
  if (room) {
    room.push(message)
  } else {
    mockMessagesByRoom[message.roomId] = [message]
  }
  return message
}
