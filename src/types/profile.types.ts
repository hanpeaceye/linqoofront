export type Profile = {
  id: string
  name: string
  handle: string
  avatarUrl?: string
  bio?: string
  followerCount?: number
  followingCount?: number
  postCount?: number
  isVerified?: boolean
}
