import { useNavigate, useParams } from 'react-router-dom'

import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/ui/loading'
import { EmptyState } from '@/components/ui/empty-state'
import { ROUTES } from '@/constants/routes'
import { useRoomDetailQuery } from '@/hooks/rooms/useRoomListQuery'
import { DirectRoom } from '@/pages/room/DirectRoom'
import { GroupRoom } from '@/pages/room/GroupRoom'

/** 방 화면 진입점. 방을 불러와 1:1 / 그룹 중 맞는 화면으로 넘긴다. */
export function RoomPage() {
  const { roomId = '' } = useParams()
  const navigate = useNavigate()
  const { data: room, isLoading, isError } = useRoomDetailQuery(roomId)

  if (isLoading) return <PageLoading label="채팅방에 입장하는 중..." />

  if (isError || !room) {
    return (
      <EmptyState
        title="채팅방에 입장할 수 없습니다"
        description="채팅방 정보를 확인해 주세요."
        action={
          <Button variant="brand" onClick={() => navigate(ROUTES.rooms)}>
            채팅방 목록으로
          </Button>
        }
      />
    )
  }

  const handleLeave = () => {
    navigate(room.chatType === 'direct' ? ROUTES.rooms : ROUTES.roomDetail(room.id))
  }

  return room.chatType === 'group' ? (
    <GroupRoom room={room} onLeave={handleLeave} />
  ) : (
    <DirectRoom room={room} onLeave={handleLeave} />
  )
}
