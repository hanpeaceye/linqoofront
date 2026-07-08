import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchNotifications } from '@/services/notifications/notification.service'

export function useNotificationsQuery() {
  return useQuery({
    queryKey: queryKeys.notifications,
    queryFn: () => fetchNotifications(),
  })
}
