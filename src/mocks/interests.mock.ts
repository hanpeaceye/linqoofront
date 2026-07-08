import type { Interest } from '@/types/interest.types'

export const mockInterests: Interest[] = [
  {
    id: 'interest-1',
    name: '개발',
    slug: 'development',
    emoji: '💻',
    description: '프론트엔드, 백엔드, 모바일 개발',
  },
  {
    id: 'interest-2',
    name: '디자인',
    slug: 'design',
    emoji: '🎨',
    description: 'UI/UX, 브랜드, 프로덕트 디자인',
  },
  {
    id: 'interest-3',
    name: '음악',
    slug: 'music',
    emoji: '🎵',
    description: '플레이리스트, 라이브, 음악 추천',
  },
  {
    id: 'interest-4',
    name: '여행',
    slug: 'travel',
    emoji: '✈️',
    description: '국내외 여행, 맛집, 명소 공유',
  },
  {
    id: 'interest-5',
    name: '스타트업',
    slug: 'startup',
    emoji: '🚀',
    description: '창업, PM, 프로덕트 스토리',
  },
  {
    id: 'interest-6',
    name: '게임',
    slug: 'gaming',
    emoji: '🎮',
    description: '콘솔, PC, 모바일 게임',
  },
]
