import type { Room } from '@/types/room.types'

export const mockRooms: Room[] = [
  {
    id: 'dm-1',
    chatType: 'direct',
    title: '준호',
    peerUserId: 'user-2',
    hostId: 'user-2',
    memberIds: ['user-1', 'user-2'],
    memberCount: 2,
    interestIds: [],
    lastMessage: '내일 미팅 가능해요?',
    lastMessageId: 'msg-dm-1-2',
    lastMessageAt: '2026-07-02T11:30:00.000Z',
    unreadCount: 1,
    createdAt: '2026-02-01T09:00:00.000Z',
  },
  {
    id: 'dm-2',
    chatType: 'direct',
    title: '서연',
    peerUserId: 'user-3',
    hostId: 'user-3',
    memberIds: ['user-1', 'user-3'],
    memberCount: 2,
    interestIds: [],
    lastMessage: '와이어프레임 공유드릴게요!',
    lastMessageId: 'msg-dm-2-1',
    lastMessageAt: '2026-07-02T10:05:00.000Z',
    createdAt: '2026-02-15T14:00:00.000Z',
  },
  {
    id: 'dm-3',
    chatType: 'direct',
    title: '태훈',
    peerUserId: 'user-4',
    hostId: 'user-4',
    memberIds: ['user-1', 'user-4'],
    memberCount: 2,
    interestIds: [],
    lastMessage: '좋아요, 그때 봬요 👋',
    lastMessageId: 'msg-dm-3-1',
    lastMessageAt: '2026-07-01T18:20:00.000Z',
    createdAt: '2026-03-10T11:00:00.000Z',
  },
  {
    id: 'room-1',
    chatType: 'group',
    title: 'Linkoo 개발자 라운지',
    description: 'Linkoo 프로덕트 개발 이야기와 기술 스택 공유',
    thumbnailUrl: 'https://picsum.photos/seed/linkoo-room-1/400/240',
    hostId: 'user-2',
    memberIds: ['user-1', 'user-2', 'user-3', 'user-4'],
    memberCount: 128,
    interestIds: ['interest-1', 'interest-5'],
    lastMessage: '오늘 UI 작업 어디까지 하셨나요?',
    lastMessageId: 'msg-1-4',
    lastMessageAt: '2026-07-02T10:20:00.000Z',
    unreadCount: 3,
    tags: ['개발', 'SNS'],
    createdAt: '2026-01-05T09:00:00.000Z',
  },
  {
    id: 'room-2',
    chatType: 'group',
    title: '모바일 UX 스터디',
    description: '390px 기준 모바일 UX 패턴과 컴포넌트 리뷰',
    thumbnailUrl: 'https://picsum.photos/seed/linkoo-room-2/400/240',
    hostId: 'user-3',
    memberIds: ['user-1', 'user-3'],
    memberCount: 56,
    interestIds: ['interest-2'],
    lastMessage: '390px 기준 레이아웃 공유드립니다.',
    lastMessageId: 'msg-2-3',
    lastMessageAt: '2026-07-02T09:45:00.000Z',
    unreadCount: 0,
    tags: ['디자인'],
    createdAt: '2026-02-12T11:00:00.000Z',
  },
  {
    id: 'room-3',
    chatType: 'group',
    title: 'Friday Live Talk',
    description: '주간 라이브 AMA · 이번 주 tema: SNS 프로덕트',
    thumbnailUrl: 'https://picsum.photos/seed/linkoo-room-3/400/240',
    hostId: 'user-4',
    memberIds: ['user-1', 'user-2', 'user-3', 'user-4'],
    memberCount: 892,
    interestIds: ['interest-5'],
    lastMessage: '곧 라이브가 시작됩니다!',
    lastMessageId: 'msg-3-2',
    lastMessageAt: '2026-07-02T08:10:00.000Z',
    isLive: true,
    tags: ['LIVE'],
    createdAt: '2026-03-01T07:00:00.000Z',
  },
]

export const mockDirectChats = mockRooms.filter((room) => room.chatType === 'direct')
export const mockGroupChats = mockRooms.filter((room) => room.chatType === 'group')

/** 메시지를 보내면 방 목록에 보이는 마지막 메시지도 따라 움직인다. */
export function touchRoomLastMessage(
  roomId: string,
  lastMessage: string,
  lastMessageAt: string,
  lastMessageId: string,
) {
  const room = mockRooms.find((item) => item.id === roomId)
  if (!room) return
  room.lastMessage = lastMessage
  room.lastMessageAt = lastMessageAt
  room.lastMessageId = lastMessageId
}
