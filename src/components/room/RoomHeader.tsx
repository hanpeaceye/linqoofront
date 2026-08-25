import { PhoneOff } from 'lucide-react'
import type { ReactNode } from 'react'

import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'

type RoomHeaderProps = {
  title: string
  subtitle: string
  isLive?: boolean
  onLeave: () => void
  /** 1:1 방은 상대 아바타를 제목 왼쪽에 세운다 */
  leading?: ReactNode
}

export function RoomHeader({ title, subtitle, isLive, onLeave, leading }: RoomHeaderProps) {
  return (
    <div className="flex items-center gap-3 border-b border-border/60 px-page-x py-3">
      {leading}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h1 className="truncate text-body-md font-semibold text-foreground">{title}</h1>
          {isLive ? (
            <Badge variant="error" size="sm">
              LIVE
            </Badge>
          ) : null}
        </div>
        <p className="text-caption text-muted-foreground">{subtitle}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="채팅방 나가기"
        onClick={onLeave}
      >
        <PhoneOff className="size-4 text-muted-foreground" aria-hidden />
      </Button>
    </div>
  )
}
