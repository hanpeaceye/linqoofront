import {
  Avatar as UiAvatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  avatarVariants,
} from '@/components/ui/avatar'

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

type UserAvatarProps = {
  name: string
  src?: string
  size?: AvatarSize
  ring?: 'none' | 'brand' | 'muted'
  showBadge?: boolean
  badge?: React.ReactNode
  /** 배지 색 등 조정 (예: 접속 중 표시를 bg-success 로) */
  badgeClassName?: string
  className?: string
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function UserAvatar({
  name,
  src,
  size = 'md',
  ring = 'none',
  showBadge = false,
  badge,
  badgeClassName,
  className,
}: UserAvatarProps) {
  return (
    <UiAvatar size={size} ring={ring} className={className}>
      {src ? <AvatarImage src={src} alt={name} /> : null}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
      {showBadge ? <AvatarBadge className={badgeClassName}>{badge}</AvatarBadge> : null}
    </UiAvatar>
  )
}

export {
  UserAvatar as Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  UiAvatar as AvatarRoot,
  avatarVariants,
  getInitials,
}
export type { AvatarSize, UserAvatarProps as AvatarProps }
