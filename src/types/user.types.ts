export type User = {
  id: string
  email: string
  name: string
  handle: string
  bio?: string
  avatarId: string
  interestIds: string[]
  followerCount: number
  followingCount: number
  postCount: number
  isVerified?: boolean
  createdAt: string
}

export type UserSummary = Pick<
  User,
  'id' | 'name' | 'handle' | 'avatarId' | 'isVerified'
>
