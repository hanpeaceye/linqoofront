import { mockDelay } from '@/mocks/delay'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import { mockNotifications } from '@/mocks/notifications.mock'
import type { Notification } from '@/types/notification.types'

export async function fetchNotifications(
  userId = CURRENT_USER_ID,
): Promise<Notification[]> {
  await mockDelay()
  return mockNotifications
    .filter((notification) => notification.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function fetchUnreadNotificationCount(
  userId = CURRENT_USER_ID,
): Promise<number> {
  await mockDelay(150)
  return mockNotifications.filter(
    (notification) => notification.userId === userId && !notification.read,
  ).length
}
