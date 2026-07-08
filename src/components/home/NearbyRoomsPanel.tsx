import { Link } from 'react-router-dom'

import { RoomCard } from '@/components/common/RoomCard'
import { Button } from '@/components/common/Button'
import { ROUTES } from '@/constants/routes'
import { mockGroupChats } from '@/mocks/rooms.mock'
import { toast } from '@/components/common/Toast'

type NearbyRoomsPanelProps = {
  onRoomClick?: () => void
}

export function NearbyRoomsPanel({ onRoomClick }: NearbyRoomsPanelProps) {
  return (
    <div className="space-y-3">
      {mockGroupChats.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onClick={() => {
            toast.info('채팅방 입장', `${room.title} — UI 예시`)
            onRoomClick?.()
          }}
        />
      ))}

      <Button variant="outline" fullWidth render={<Link to={ROUTES.rooms} onClick={onRoomClick} />}>
        전체 채팅방 목록 보기
      </Button>
    </div>
  )
}
