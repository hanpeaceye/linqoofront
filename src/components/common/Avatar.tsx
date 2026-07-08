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
  className,
}: UserAvatarProps) {
  return (
    <UiAvatar size={size} ring={ring} className={className}>
      {src ? <AvatarImage src={src} alt={name} /> : null}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
      {showBadge ? <AvatarBadge>{badge}</AvatarBadge> : null}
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
