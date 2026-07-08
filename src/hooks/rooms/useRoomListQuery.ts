import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { fetchRoomById, fetchRooms } from '@/services/rooms/room.service'

export function useRoomListQuery() {
  return useQuery({
    queryKey: queryKeys.rooms,
    queryFn: fetchRooms,
  })
}

export function useRoomDetailQuery(roomId: string) {
  return useQuery({
    queryKey: queryKeys.room(roomId),
    queryFn: () => fetchRoomById(roomId),
    enabled: Boolean(roomId),
  })
}
