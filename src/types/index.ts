import type { Avatar } from '@/types/avatar.types'
import type { FriendWithProfile } from '@/types/friend.types'
import type { Profile } from '@/types/profile.types'
import type { User } from '@/types/user.types'

export type { Avatar } from '@/types/avatar.types'
export type { Friend, FriendStatus, FriendWithProfile } from '@/types/friend.types'
export type { Interest } from '@/types/interest.types'
export type { Message, MessageType, MessageWithSender } from '@/types/message.types'
export type { Notification, NotificationType } from '@/types/notification.types'
export type { Post, PostAuthor } from '@/types/post.types'
export type { Profile } from '@/types/profile.types'
export type { Room } from '@/types/room.types'
export type { User, UserSummary } from '@/types/user.types'

export function toProfile(user: User, avatar?: Avatar): Profile {
  return {
    id: user.id,
    name: user.name,
    handle: user.handle,
    avatarUrl: avatar?.imageUrl,
    bio: user.bio,
    followerCount: user.followerCount,
    followingCount: user.followingCount,
    postCount: user.postCount,
    isVerified: user.isVerified,
  }
}

export function friendToProfile(friend: FriendWithProfile): Profile {
  return {
    id: friend.friendUserId,
    name: friend.name,
    handle: friend.handle,
    avatarUrl: friend.avatarUrl,
    bio: friend.bio,
    followerCount: friend.followerCount,
    followingCount: friend.followingCount,
    isVerified: friend.isVerified,
  }
}
