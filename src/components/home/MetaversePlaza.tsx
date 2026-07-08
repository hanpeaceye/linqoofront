import type { ReactNode } from 'react'
import { ChevronDown, MapPin, Users } from 'lucide-react'

import { PlazaUserMarker } from '@/components/home/PlazaUserMarker'
import { PlazaUserMenuPopover } from '@/components/home/PlazaUserMenuPopover'
import { Badge } from '@/components/common/Badge'
import type { PlazaUser } from '@/mocks/plaza.mock'
import type { PlazaServer } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

const ACCENT_GRADIENT: Record<PlazaServer['accent'], string> = {
  brand: 'from-brand/25 via-info/15 to-background',
  info: 'from-info/25 via-brand/10 to-background',
  success: 'from-success/20 via-info/10 to-background',
  warning: 'from-warning/20 via-brand/10 to-background',
}

type MetaversePlazaProps = {
  plaza: PlazaServer
  users: PlazaUser[]
  speechBubbles?: Record<string, string>
  className?: string
  children?: ReactNode
  onUserSelect?: (user: PlazaUser) => void
  selectedUser?: PlazaUser | null
  onUserMenuClose?: () => void
  onOpenServerPicker?: () => void
}

export function MetaversePlaza({
  plaza,
  users,
  speechBubbles = {},
  className,
  children,
  onUserSelect,
  selectedUser = null,
  onUserMenuClose,
  onOpenServerPicker,
}: MetaversePlazaProps) {
  return (
    <div
      className={cn(
        'relative size-full overflow-hidden bg-background',
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-b',
          ACCENT_GRADIENT[plaza.accent],
        )}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, oklch(0.68 0.17 275 / 30%) 0%, transparent 50%), radial-gradient(circle at 80% 65%, oklch(0.58 0.14 240 / 25%) 0%, transparent 45%), radial-gradient(circle at 50% 100%, oklch(0.52 0.19 275 / 15%) 0%, transparent 55%)',
        }}
      />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4 pt-[calc(1rem+var(--header-height))]">
        <button
          type="button"
          onClick={onOpenServerPicker}
          className="inline-flex max-w-[58%] items-center gap-1.5 rounded-full border border-border/50 bg-surface-overlay/90 px-3 py-1.5 text-left shadow-elevation-xs backdrop-blur-sm transition-colors hover:bg-surface-overlay active:bg-muted/60"
          aria-label="광장 서버 선택"
        >
          <MapPin className="size-3.5 shrink-0 text-brand" aria-hidden />
          <span className="truncate text-body-sm font-semibold text-foreground">
            {plaza.landmark} 광장
          </span>
          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
        </button>
        <div className="flex gap-2">
          <Badge variant="neutral" size="md" className="gap-1.5 bg-surface-overlay/90 backdrop-blur-sm">
            <Users className="size-3.5" aria-hidden />
            {plaza.onlineCount}명 접속
          </Badge>
        </div>
      </div>

      {users.map((user) => (
        <PlazaUserMarker
          key={user.id}
          user={user}
          speechBubble={speechBubbles[user.id]}
          onSelect={onUserSelect}
          isSelected={selectedUser?.id === user.id}
        />
      ))}

      {selectedUser && onUserMenuClose ? (
        <PlazaUserMenuPopover user={selectedUser} onClose={onUserMenuClose} />
      ) : null}

      {children}
    </div>
  )
}
