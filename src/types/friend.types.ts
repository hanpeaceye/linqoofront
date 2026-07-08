export type FriendStatus = 'pending' | 'accepted' | 'blocked'

export type Friend = {
  id: string
  userId: string
  friendUserId: string
  status: FriendStatus
  isFollowing: boolean
  mutualFriendCount?: number
  createdAt: string
}

export type FriendWithProfile = Friend & {
  name: string
  handle: string
  avatarUrl?: string
  bio?: string
  followerCount: number
  followingCount: number
  isVerified?: boolean
}
