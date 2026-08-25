import { mockDelay } from '@/mocks/delay'
import { currentUserId } from '@/mocks/index'
import { mockNotifications } from '@/mocks/notifications.mock'
import type { Notification } from '@/types/notification.types'

export async function fetchNotifications(
  userId = currentUserId(),
): Promise<Notification[]> {
  await mockDelay()
  return mockNotifications
    .filter((notification) => notification.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function fetchUnreadNotificationCount(
  userId = currentUserId(),
): Promise<number> {
  await mockDelay(150)
  return mockNotifications.filter(
    (notification) => notification.userId === userId && !notification.read,
  ).length
}
