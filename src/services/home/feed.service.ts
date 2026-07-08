import type { Post } from '@/types/post.types'

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    author: {
      id: 'user-1',
      name: '민지',
      handle: 'minji',
      avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=minji',
    },
    content: '오늘 카페에서 작업 중 ☕️ Linkoo 첫 피드 테스트!',
    createdAt: '2026-07-02T09:12:00.000Z',
    likeCount: 24,
    commentCount: 3,
  },
  {
    id: 'post-2',
    author: {
      id: 'user-2',
      name: '준호',
      handle: 'junho',
      avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=junho',
    },
    content: '모바일 우선 UI로 SNS 느낌 살려보기. 390px 기준 레이아웃 확인 완료.',
    imageUrl: 'https://picsum.photos/seed/linkoo/720/480',
    createdAt: '2026-07-02T08:40:00.000Z',
    likeCount: 58,
    commentCount: 12,
  },
  {
    id: 'post-3',
    author: {
      id: 'user-3',
      name: '서연',
      handle: 'seoyeon',
      avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=seoyeon',
    },
    content: 'Mock Data + TanStack Query + Zustand 조합으로 빠르게 프로토타입 만들기 👍',
    createdAt: '2026-07-02T07:05:00.000Z',
    likeCount: 11,
    commentCount: 1,
  },
]

export async function fetchPosts(): Promise<Post[]> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return mockPosts
}
