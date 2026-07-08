import { create } from 'zustand'

type FeedStore = {
  likedPostIds: Set<string>
  toggleLike: (postId: string) => void
}

export const useFeedStore = create<FeedStore>((set) => ({
  likedPostIds: new Set<string>(),

  toggleLike: (postId) => {
    set((state) => {
      const next = new Set(state.likedPostIds)
      if (next.has(postId)) {
        next.delete(postId)
      } else {
        next.add(postId)
      }
      return { likedPostIds: next }
    })
  },
}))
