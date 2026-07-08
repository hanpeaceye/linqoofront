export type PostAuthor = {
  id: string
  name: string
  handle: string
  avatarUrl?: string
}

export type Post = {
  id: string
  author: PostAuthor
  content: string
  imageUrl?: string
  createdAt: string
  likeCount: number
  commentCount: number
}
