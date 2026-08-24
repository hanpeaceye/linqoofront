import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { PlazaSpeechBubble } from '@/components/home/PlazaSpeechBubble'
import type { PlazaUser } from '@/mocks/plaza.mock'
import { cn } from '@/utils/cn'

type PlazaUserMarkerProps = {
  user: PlazaUser
  speechBubble?: string
  onSelect?: (user: PlazaUser) => void
  isSelected?: boolean
}

/**
 * 광장에 서 있는 다른 사람.
 * 위치·깊이는 StageObject 가 잡고, 여기서는 생김새만 그린다.
 */
export function PlazaUserMarker({
  user,
  speechBubble,
  onSelect,
  isSelected = false,
}: PlazaUserMarkerProps) {
  return (
    <button
      type="button"
      aria-label={`${user.name} — 탭하여 메뉴 열기`}
      aria-expanded={isSelected}
      onClick={() => onSelect?.(user)}
      className={cn(
        'flex flex-col items-center gap-1 rounded-xl p-1 transition-transform active:scale-95',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        isSelected && 'ring-2 ring-brand/40 ring-offset-2 ring-offset-background',
      )}
    >
      <div className="relative">
        {speechBubble ? <PlazaSpeechBubble text={speechBubble} variant="other" /> : null}
        <Avatar name={user.name} size="md" ring={user.friendStatus === 'friend' ? 'brand' : 'muted'} />
        <span
          aria-hidden
          className="absolute -bottom-1 left-1/2 -z-[1] h-1.5 w-8 -translate-x-1/2 rounded-[50%] bg-foreground/25 blur-[2px]"
        />
      </div>
      <div className="flex flex-col items-center gap-0.5">
        <span className="rounded-full bg-surface-overlay/90 px-2 py-0.5 text-caption text-foreground backdrop-blur-sm">
          {user.name}
        </span>
        {user.friendStatus === 'friend' ? (
          <Badge variant="brand" size="sm" className="bg-brand-muted">
            친구
          </Badge>
        ) : null}
      </div>
    </button>
  )
}
