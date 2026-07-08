export type NotificationType =
  | 'like'
  | 'follow'
  | 'message'
  | 'room'
  | 'friend'
  | 'system'

export type Notification = {
  id: string
  userId: string
  type: NotificationType
  title: string
  body?: string
  read: boolean
  createdAt: string
  actorId?: string
  roomId?: string
  targetUrl?: string
}
