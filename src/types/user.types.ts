export type User = {
  id: string
  email: string
  name: string
  handle: string
  bio?: string
  /** constants/auth 의 AVATAR_PRESETS 키. 3D 클라이언트와 같은 값을 쓴다. */
  avatarPreset: string
  interestIds: string[]
  followerCount: number
  followingCount: number
  postCount: number
  isVerified?: boolean
  createdAt: string
}

export type UserSummary = Pick<
  User,
  'id' | 'name' | 'handle' | 'avatarPreset' | 'isVerified'
>
