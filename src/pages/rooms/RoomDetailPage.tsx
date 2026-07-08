import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { PageLoading } from '@/components/common/Loading'
import { EmptyState } from '@/components/ui/empty-state'
import { useRoomDetailQuery } from '@/hooks/rooms/useRoomListQuery'
import { ROUTES } from '@/constants/routes'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

export function RoomDetailPage() {
  const { roomId = '' } = useParams()
  const navigate = useNavigate()
  const { data: room, isLoading, isError } = useRoomDetailQuery(roomId)

  if (isLoading) {
    return <PageLoading label="채팅방 정보를 불러오는 중..." />
  }

  if (isError || !room) {
    return (
      <EmptyState
        title="채팅방을 찾을 수 없습니다"
        description="존재하지 않거나 삭제된 채팅방입니다."
        action={
          <Button variant="brand" onClick={() => navigate(ROUTES.rooms)}>
            채팅방 목록으로
          </Button>
        }
      />
    )
  }

  return (
    <section className="space-y-5 px-page-x py-page-y">
      <div className="overflow-hidden rounded-2xl">
        <img
          src={room.thumbnailUrl}
          alt=""
          className="aspect-video w-full object-cover"
        />
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-title-lg text-foreground">{room.title}</h1>
          {room.isLive ? <Badge variant="error">LIVE</Badge> : null}
        </div>
        <p className="text-body-sm text-muted-foreground">
          {room.memberCount.toLocaleString()}명 참여 중
          {room.lastMessageAt
            ? ` · ${formatRelativeTime(room.lastMessageAt)}`
            : null}
        </p>
      </div>

      {room.lastMessage ? (
        <p className="rounded-xl bg-muted/50 px-4 py-3 text-body-md text-foreground">
          {room.lastMessage}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {room.tags?.map((tag) => (
          <Badge key={tag} variant="neutral">
            {tag}
          </Badge>
        ))}
      </div>

      <Button
        variant="brand"
        fullWidth
        onClick={() => navigate(ROUTES.room(room.id))}
      >
        채팅방 입장하기
      </Button>
    </section>
  )
}
