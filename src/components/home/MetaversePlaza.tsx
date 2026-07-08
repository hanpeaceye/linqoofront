import type { ReactNode } from 'react'
import { MapPin, Users } from 'lucide-react'

import { PlazaUserMarker } from '@/components/home/PlazaUserMarker'
import { Badge } from '@/components/common/Badge'
import type { PlazaUser } from '@/mocks/plaza.mock'
import { mockPlazaUsers } from '@/mocks/plaza.mock'
import { cn } from '@/utils/cn'

type MetaversePlazaProps = {
  onlineCount?: number
  users?: PlazaUser[]
  speechBubbles?: Record<string, string>
  className?: string
  children?: ReactNode
  onUserSelect?: (user: PlazaUser) => void
}

export function MetaversePlaza({
  onlineCount = 128,
  users = mockPlazaUsers,
  speechBubbles = {},
  className,
  children,
  onUserSelect,
}: MetaversePlazaProps) {
  const inRoomCount = users.filter((user) => user.inRoom).length

  return (
    <div
      className={cn(
        'relative size-full overflow-hidden bg-background',
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand/25 via-info/15 to-background" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, oklch(0.68 0.17 275 / 30%) 0%, transparent 50%), radial-gradient(circle at 80% 65%, oklch(0.58 0.14 240 / 25%) 0%, transparent 45%), radial-gradient(circle at 50% 100%, oklch(0.52 0.19 275 / 15%) 0%, transparent 55%)',
        }}
      />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4">
        <Badge variant="brand" size="md" className="gap-1.5 bg-surface-overlay/90 backdrop-blur-sm">
          <MapPin className="size-3.5" aria-hidden />
          Linkoo 광장
        </Badge>
        <div className="flex gap-2">
          {inRoomCount > 0 ? (
            <Badge variant="success" size="md" className="gap-1.5 bg-surface-overlay/90 backdrop-blur-sm">
              <Users className="size-3.5" aria-hidden />
              {inRoomCount}명 대화 중
            </Badge>
          ) : null}
          <Badge variant="neutral" size="md" className="gap-1.5 bg-surface-overlay/90 backdrop-blur-sm">
            <Users className="size-3.5" aria-hidden />
            {onlineCount}명 접속
          </Badge>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute left-1/2 bottom-[32%] h-32 w-48 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
      />
      <div className="absolute inset-x-8 bottom-[26%] h-4 rounded-full bg-border/70" />
      <div className="absolute inset-x-14 bottom-[22%] h-10 rounded-3xl bg-muted/50" />

      {users.map((user) => (
        <PlazaUserMarker
          key={user.id}
          user={user}
          speechBubble={speechBubbles[user.id]}
          onSelect={onUserSelect}
        />
      ))}

      {children}
    </div>
  )
}
