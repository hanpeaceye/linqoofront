import { findPreset } from '@/constants/auth'
import type { FriendWithProfile } from '@/types/friend.types'
import type { Profile } from '@/types/profile.types'
import type { User } from '@/types/user.types'

/** 도메인 User → 화면이 쓰는 Profile. 아바타는 프리셋 한 곳에서만 해석한다. */
export function toProfile(user: User): Profile {
  return {
    id: user.id,
    name: user.name,
    handle: user.handle,
    avatarUrl: findPreset(user.avatarPreset)?.imageUrl,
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
