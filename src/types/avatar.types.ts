export type AvatarCategory = 'preset' | 'custom'

export type Avatar = {
  id: string
  label: string
  imageUrl: string
  category: AvatarCategory
  userId?: string
  isDefault?: boolean
}
