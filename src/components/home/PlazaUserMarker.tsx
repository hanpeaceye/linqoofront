import { MessageCircle, Sparkles } from 'lucide-react'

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

function SelfMarkerContent({
  user,
  speechBubble,
}: {
  user: PlazaUser
  speechBubble?: string
}) {
  return (
    <>
      <div className="relative flex items-center justify-center">
        {speechBubble ? (
          <PlazaSpeechBubble text={speechBubble} variant="self" />
        ) : null}
        <span
          aria-hidden
          className="absolute size-20 animate-pulse rounded-full bg-brand/15"
        />
        <span
          aria-hidden
          className="absolute size-[4.5rem] rounded-full ring-2 ring-brand/25 ring-offset-2 ring-offset-background"
        />
        <Avatar
          name={user.name}
          size="xl"
          ring="brand"
          className="relative z-[1] shadow-brand"
        />
        <span
          aria-hidden
          className="absolute -bottom-1 left-1/2 z-0 h-2.5 w-12 -translate-x-1/2 rounded-full bg-brand/35 blur-[2px]"
        />
        <Badge
          variant="brand"
          size="sm"
          className="absolute -top-1 -right-1 z-[2] gap-0.5 px-1.5 shadow-sm"
        >
          <Sparkles className="size-2.5" aria-hidden />
          나
        </Badge>
      </div>
      <span className="rounded-full bg-brand px-3 py-1 text-body-sm font-semibold text-brand-foreground shadow-brand">
        {user.name}
      </span>
    </>
  )
}

function OtherMarkerContent({
  user,
  speechBubble,
}: {
  user: PlazaUser
  speechBubble?: string
}) {
  return (
    <>
      <div className="relative">
        {speechBubble ? (
          <PlazaSpeechBubble text={speechBubble} variant="other" />
        ) : null}
        <Avatar
          name={user.name}
          size="md"
          ring={user.inRoom ? 'muted' : 'brand'}
          className={cn(user.inRoom && 'opacity-90')}
        />
        {user.inRoom ? (
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-success ring-2 ring-background"
          >
            <MessageCircle className="size-2.5 text-success-foreground" />
          </span>
        ) : (
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-brand ring-2 ring-background"
          />
        )}
      </div>
      <div className="flex flex-col items-center gap-0.5">
        <span className="rounded-full bg-surface-overlay/90 px-2.5 py-0.5 text-body-sm text-foreground backdrop-blur-sm">
          {user.name}
        </span>
        {user.inRoom ? (
          <Badge variant="success" size="sm" dot className="bg-success-muted">
            참여 중
          </Badge>
        ) : user.friendStatus === 'friend' ? (
          <Badge variant="brand" size="sm" className="bg-brand-muted">
            친구
          </Badge>
        ) : null}
      </div>
    </>
  )
}

export function PlazaUserMarker({
  user,
  speechBubble,
  onSelect,
  isSelected = false,
}: PlazaUserMarkerProps) {
  const isInteractive = !user.isSelf && Boolean(onSelect)

  const content = user.isSelf ? (
    <SelfMarkerContent user={user} speechBubble={speechBubble} />
  ) : (
    <OtherMarkerContent user={user} speechBubble={speechBubble} />
  )

  const markerStyle = {
    left: user.x,
    top: user.y,
    transform: 'translate(-50%, -50%)',
  }

  if (!isInteractive) {
    return (
      <div
        className={cn(
          'absolute flex flex-col items-center gap-1.5',
          user.isSelf ? 'z-[2]' : 'z-[1]',
        )}
        style={markerStyle}
      >
        {content}
      </div>
    )
  }

  return (
    <button
      type="button"
      aria-label={`${user.name}${user.inRoom ? ', 대화방 참여 중' : ''} — 탭하여 메뉴 열기`}
      aria-expanded={isSelected}
      onClick={() => onSelect?.(user)}
      className={cn(
        'absolute flex flex-col items-center gap-1 rounded-xl p-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        isSelected ? 'z-[3] scale-105 ring-2 ring-brand/40 ring-offset-2 ring-offset-background' : 'z-[1]',
      )}
      style={markerStyle}
    >
      {content}
    </button>
  )
}
