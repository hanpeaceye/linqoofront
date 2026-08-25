export type MessageType = 'text' | 'image' | 'system'

export type Message = {
  id: string
  roomId: string
  senderId: string
  content: string
  type: MessageType
  createdAt: string
  imageUrl?: string
}

export type MessageWithSender = Message & {
  senderName: string
  senderAvatarUrl?: string
  /** 목록·말풍선에는 쓰지 않는다. 프로필 이동 등 후속 기능용. */
  senderHandle?: string
}
