import type { ComponentProps } from 'react'

import { Avatar } from '@/components/common/Avatar'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { cn } from '@/utils/cn'
import type { Profile } from '@/types/profile.types'

type ProfileCardProps = ComponentProps<'article'> & {
  profile: Profile
  isFollowing?: boolean
  onFollow?: () => void
  onClick?: () => void
  compact?: boolean
}

function ProfileCard({
  profile,
  isFollowing = false,
  onFollow,
  onClick,
  compact = false,
  className,
  ...props
}: ProfileCardProps) {
  const isInteractive = Boolean(onClick)

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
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
        'rounded-xl border border-border/70 bg-card p-4 shadow-elevation-xs transition-colors',
        isInteractive && 'cursor-pointer hover:bg-muted/40 active:bg-muted/60',
        className,
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        <Avatar
          name={profile.name}
          src={profile.avatarUrl}
          size={compact ? 'md' : 'lg'}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-body-md font-semibold text-foreground">
              {profile.name}
            </h3>
            {profile.isVerified ? (
              <Badge variant="info" size="sm">
                Verified
              </Badge>
            ) : null}
          </div>
          <p className="text-body-sm text-muted-foreground">@{profile.handle}</p>

          {!compact && profile.bio ? (
            <p className="mt-2 line-clamp-2 text-body-sm text-foreground/90">
              {profile.bio}
            </p>
          ) : null}

          {!compact ? (
            <div className="mt-3 flex flex-wrap gap-3 text-body-sm">
              {profile.postCount !== undefined ? (
                <span>
                  <strong className="text-foreground">{profile.postCount}</strong>{' '}
                  <span className="text-muted-foreground">게시물</span>
                </span>
              ) : null}
              {profile.followerCount !== undefined ? (
                <span>
                  <strong className="text-foreground">
                    {profile.followerCount.toLocaleString()}
                  </strong>{' '}
                  <span className="text-muted-foreground">팔로워</span>
                </span>
              ) : null}
              {profile.followingCount !== undefined ? (
                <span>
                  <strong className="text-foreground">
                    {profile.followingCount.toLocaleString()}
                  </strong>{' '}
                  <span className="text-muted-foreground">팔로잉</span>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {onFollow ? (
          <Button
            type="button"
            size="sm"
            variant={isFollowing ? 'secondary' : 'brand'}
            onClick={(event) => {
              event.stopPropagation()
              onFollow()
            }}
          >
            {isFollowing ? '팔로잉' : '팔로우'}
          </Button>
        ) : null}
      </div>
    </article>
  )
}

export { ProfileCard }
export type { ProfileCardProps }
