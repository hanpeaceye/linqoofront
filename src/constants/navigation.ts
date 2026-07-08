import { Globe, MessageCircle, Newspaper, User, Users } from 'lucide-react'

import type { BottomNavigationLinkItem } from '@/components/common/BottomNavigation'
import { ROUTES } from '@/constants/routes'

export const BOTTOM_NAV_ITEMS: BottomNavigationLinkItem[] = [
  { key: 'home', label: '홈', icon: Globe, href: ROUTES.home },
  { key: 'feed', label: '피드', icon: Newspaper, href: ROUTES.feed },
  { key: 'rooms', label: '채팅방', icon: MessageCircle, href: ROUTES.rooms },
  { key: 'friends', label: '친구', icon: Users, href: ROUTES.friends },
  { key: 'profile', label: '프로필', icon: User, href: ROUTES.profile },
]

/** @deprecated BOTTOM_NAV_ITEMS 사용 */
export const NAV_ITEMS = BOTTOM_NAV_ITEMS
