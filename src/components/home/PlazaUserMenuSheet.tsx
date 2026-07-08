import type { LucideIcon } from 'lucide-react'
import {
  ChevronRight,
  Clock3,
  MessageSquare,
  UserCheck,
  UserPlus,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import {
  BottomSheet,
  BottomSheetContent,
  RoomCard,
} from '@/components/common'
import { ROUTES } from '@/constants/routes'
import { getRoomById, getUserById } from '@/mocks'
import type { PlazaUser } from '@/mocks/plaza.mock'
import { toast } from '@/components/common/Toast'
import { cn } from '@/utils/cn'

type PlazaUserMenuSheetProps = {
  user: PlazaUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type MenuActionCardProps = {
  icon: LucideIcon
  label: string
  description?: string
  onClick?: () => void
  disabled?: boolean
  compact?: boolean
}

function MenuActionCard({
  icon: Icon,
  label,
  description,
  onClick,
  disabled = false,
  compact = false,
}: MenuActionCardProps) {
  const isInteractive = Boolean(onClick) && !disabled

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onClick={isInteractive ? onClick : undefined}
      onKeyDown={
        isInteractive
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
      className={cn(
        'flex items-center gap-2.5 rounded-lg border border-border/50 bg-muted/20 transition-colors',
        compact ? 'px-3 py-2.5' : 'p-3',
        isInteractive && 'cursor-pointer hover:bg-muted/40 active:bg-muted/60',
        disabled && 'opacity-60',
      )}
    >
      <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-foreground',
            compact ? 'text-body-sm font-medium' : 'text-body-md font-semibold',
          )}
        >
          {label}
        </p>
        {description ? (
          <p className="mt-0.5 truncate text-caption text-muted-foreground">{description}</p>
        ) : null}
      </div>

      {isInteractive ? (
        <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/70" aria-hidden />
      ) : null}
    </article>
  )
}

export function PlazaUserMenuSheet({ user, open, onOpenChange }: PlazaUserMenuSheetProps) {
  const navigate = useNavigate()

  if (!user) return null

  const profile = getUserById(user.id)
  const activeRoom = user.roomId ? getRoomById(user.roomId) : undefined
  const directRoom = user.directChatId ? getRoomById(user.directChatId) : undefined

  const isFriend = user.friendStatus === 'friend'
  const isPending = user.friendStatus === 'pending'
  const handle = profile?.handle ?? user.name.toLowerCase()

  const closeAndNavigate = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  const handleJoinRoom = () => {
    if (!user.roomId) return
    closeAndNavigate(ROUTES.room(user.roomId))
  }

  const handleDirectChat = () => {
    if (isFriend && user.directChatId) {
      closeAndNavigate(ROUTES.room(user.directChatId))
      return
    }

    toast.success('1:1 채팅', `${user.name}님과의 채팅 — UI 예시`)
    onOpenChange(false)
  }

  const handleAddFriend = () => {
    toast.success('친구 추가', `${user.name}님에게 친구 요청을 보냈어요 — UI 예시`)
    onOpenChange(false)
  }

  const handleViewProfile = () => {
    toast.info('프로필', `${user.name}님 프로필 — UI 예시`)
    onOpenChange(false)
  }

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      <BottomSheetContent className="gap-0 p-0">
        <div className="space-y-3 px-page-x py-4">
          {isFriend ? (
            <button
              type="button"
              onClick={handleViewProfile}
              className="flex w-full items-center gap-2.5 rounded-lg text-left transition-colors hover:bg-muted/40 active:bg-muted/60"
              aria-label={`${user.name} 프로필 보기`}
            >
              <Avatar name={user.name} size="md" ring="brand" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="truncate text-body-md font-semibold text-foreground">
                    {user.name}
                  </span>
                  <Badge variant="neutral" size="sm" className="gap-1">
                    <UserCheck className="size-3" aria-hidden />
                    친구
                  </Badge>
                </div>
                <p className="text-caption text-muted-foreground">@{handle}</p>
              </div>
              <span className="shrink-0 text-body-sm font-medium text-brand">프로필</span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground/70" aria-hidden />
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <Avatar name={user.name} size="md" ring="brand" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="truncate text-body-md font-semibold text-foreground">
                    {user.name}
                  </h2>
                  {isPending ? (
                    <Badge variant="neutral" size="sm" className="gap-1">
                      <Clock3 className="size-3" aria-hidden />
                      요청 대기
                    </Badge>
                  ) : null}
                </div>
                <p className="text-caption text-muted-foreground">@{handle}</p>
              </div>
            </div>
          )}

          {activeRoom ? (
            <section className="space-y-2" aria-label="참여 중인 채팅방">
              <p className="text-caption font-medium text-muted-foreground">참여 중인 채팅방</p>
              <RoomCard room={activeRoom} onClick={handleJoinRoom} />
            </section>
          ) : null}

          <section className="space-y-2" aria-label="채팅">
            <p className="text-caption font-medium text-muted-foreground">채팅</p>
            <MenuActionCard
              compact
              icon={MessageSquare}
              label="1:1 채팅방 가기"
              description={directRoom?.lastMessage}
              onClick={handleDirectChat}
            />
          </section>

          {!isFriend ? (
            <section className="space-y-2" aria-label="친구">
              {isPending ? (
                <MenuActionCard
                  compact
                  icon={Clock3}
                  label="친구 요청 대기 중"
                  disabled
                />
              ) : (
                <MenuActionCard
                  compact
                  icon={UserPlus}
                  label="친구추가하기"
                  onClick={handleAddFriend}
                />
              )}
            </section>
          ) : null}
        </div>
      </BottomSheetContent>
    </BottomSheet>
  )
}
