import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchMessagesByRoomId } from '@/services/messages/message.service'

export function useRoomMessagesQuery(roomId: string) {
  return useQuery({
    queryKey: queryKeys.roomMessages(roomId),
    queryFn: () => fetchMessagesByRoomId(roomId),
    enabled: Boolean(roomId),
  })
}
