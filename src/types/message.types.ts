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
  senderHandle: string
  senderAvatarUrl?: string
}
