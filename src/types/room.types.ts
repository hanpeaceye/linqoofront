export type RoomChatType = 'direct' | 'group'

export type Room = {
  id: string
  chatType: RoomChatType
  title: string
  description?: string
  thumbnailUrl?: string
  hostId: string
  memberIds: string[]
  memberCount: number
  /** 1:1 채팅 상대 사용자 ID */
  peerUserId?: string
  interestIds: string[]
  lastMessage?: string
  lastMessageId?: string
  lastMessageAt?: string
  unreadCount?: number
  isLive?: boolean
  tags?: string[]
  createdAt: string
}
