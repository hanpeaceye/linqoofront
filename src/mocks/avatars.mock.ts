import type { Avatar } from '@/types/avatar.types'

export const mockAvatars: Avatar[] = [
  {
    id: 'avatar-1',
    label: '민지',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=minji',
    category: 'preset',
    userId: 'user-1',
    isDefault: true,
  },
  {
    id: 'avatar-2',
    label: '준호',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=junho',
    category: 'preset',
    userId: 'user-2',
    isDefault: true,
  },
  {
    id: 'avatar-3',
    label: '서연',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=seoyeon',
    category: 'preset',
    userId: 'user-3',
    isDefault: true,
  },
  {
    id: 'avatar-4',
    label: '태훈',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=taehoon',
    category: 'preset',
    userId: 'user-4',
    isDefault: true,
  },
  {
    id: 'avatar-5',
    label: '라일락',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=lilac',
    category: 'preset',
  },
  {
    id: 'avatar-6',
    label: '오션',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=ocean',
    category: 'preset',
  },
  {
    id: 'avatar-7',
    label: '선셋',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sunset',
    category: 'preset',
  },
  {
    id: 'avatar-8',
    label: '포레스트',
    imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=forest',
    category: 'preset',
  },
]

export const mockPresetAvatars = mockAvatars.filter((avatar) => !avatar.userId)
