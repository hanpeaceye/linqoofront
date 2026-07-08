import type { LucideIcon } from 'lucide-react'
import {
  Ban,
  Clock3,
  DoorOpen,
  MessageSquare,
  User,
  UserPlus,
  Users,
} from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import type { PlazaUser } from '@/mocks/plaza.mock'
import { toast } from '@/components/common/Toast'
import { cn } from '@/utils/cn'

type PlazaUserMenuPopoverProps = {
  user: PlazaUser
  onClose: () => void
}

type MenuItemProps = {
  icon: LucideIcon
  label: string
  onClick?: () => void
  disabled?: boolean
  tone?: 'default' | 'destructive'
}

function MenuItem({ icon: Icon, label, onClick, disabled = false, tone = 'default' }: MenuItemProps) {
  const isDestructive = tone === 'destructive'

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-body-sm transition-colors',
        isDestructive
          ? 'text-destructive hover:bg-destructive/10 disabled:text-destructive/50'
          : 'text-foreground hover:bg-muted/60 disabled:text-muted-foreground',
        disabled && 'cursor-not-allowed opacity-60',
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden />
      <span className="truncate">{label}</span>
    </button>
  )
}

function getMenuPosition(user: PlazaUser) {
  const x = Number.parseFloat(user.x)
  const y = Number.parseFloat(user.y)
  const placeLeft = x > 58
  const placeAbove = y > 68

  return {
    left: user.x,
    top: user.y,
    transform: placeLeft
      ? placeAbove
        ? 'translate(calc(-100% - 14px), calc(-100% - 14px))'
        : 'translate(calc(-100% - 14px), 14px)'
      : placeAbove
        ? 'translate(14px, calc(-100% - 14px))'
        : 'translate(14px, 14px)',
  }
}

export function PlazaUserMenuPopover({ user, onClose }: PlazaUserMenuPopoverProps) {
  const navigate = useNavigate()
  const isFriend = user.friendStatus === 'friend'
  const isPending = user.friendStatus === 'pending'
  const canJoinRoom = user.inRoom && Boolean(user.roomId)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const closeAndNavigate = (path: string) => {
    onClose()
    navigate(path)
  }

  const handleDirectChat = () => {
    if (isFriend && user.directChatId) {
      closeAndNavigate(ROUTES.room(user.directChatId))
      return
    }

    toast.success('1:1 채팅', `${user.name}님과의 채팅 — UI 예시`)
    onClose()
  }

  const handleJoinRoom = () => {
    if (!user.roomId) return
    closeAndNavigate(ROUTES.room(user.roomId))
  }

  const handleViewProfile = () => {
    toast.info('프로필', `${user.name}님 프로필 — UI 예시`)
    onClose()
  }

  const handleAddFriend = () => {
    toast.success('친구 추가', `${user.name}님에게 친구 요청을 보냈어요 — UI 예시`)
    onClose()
  }

  const handleGroupChat = () => {
    toast.success('그룹 대화', `${user.name}님을 초대한 그룹 채팅 — UI 예시`)
    onClose()
  }

  const handleBlock = () => {
    toast.info('차단', `${user.name}님을 차단했어요 — UI 예시`)
    onClose()
  }

  return (
    <>
      <button
        type="button"
        aria-label="메뉴 닫기"
        className="absolute inset-0 z-20"
        onClick={onClose}
      />
      <div
        role="menu"
        aria-label={`${user.name} 메뉴`}
        className="absolute z-30 min-w-[10.5rem] rounded-xl border border-border/70 bg-popover/95 p-1 shadow-elevation-lg ring-1 ring-border/40 backdrop-blur-md"
        style={getMenuPosition(user)}
      >
        <p className="px-2.5 py-1.5 text-caption font-semibold text-foreground">{user.name}</p>
        <div className="h-px bg-border/60" role="separator" />

        {isFriend ? (
          <>
            <MenuItem icon={User} label="프로필 보기" onClick={handleViewProfile} />
            <MenuItem icon={MessageSquare} label="1:1 채팅방 가기" onClick={handleDirectChat} />
            {canJoinRoom ? (
              <MenuItem icon={DoorOpen} label="채팅방 입장" onClick={handleJoinRoom} />
            ) : null}
          </>
        ) : (
          <>
            {isPending ? (
              <MenuItem icon={Clock3} label="친구 요청 대기" disabled />
            ) : (
              <MenuItem icon={UserPlus} label="친구추가" onClick={handleAddFriend} />
            )}
            <MenuItem icon={MessageSquare} label="1:1 대화" onClick={handleDirectChat} />
            <MenuItem icon={Users} label="그룹 대화" onClick={handleGroupChat} />
            {canJoinRoom ? (
              <MenuItem icon={DoorOpen} label="채팅방 입장" onClick={handleJoinRoom} />
            ) : null}
            <div className="my-0.5 h-px bg-border/60" role="separator" />
            <MenuItem icon={Ban} label="차단" onClick={handleBlock} tone="destructive" />
          </>
        )}
      </div>
    </>
  )
}
