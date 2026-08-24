import { motion } from 'framer-motion'
import { Heart, MessageCircle } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useFeedStore } from '@/store/home/feed.store'
import type { Post } from '@/types/post.types'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

type FeedCardProps = {
  post: Post
  index: number
}

export function FeedCard({ post, index }: FeedCardProps) {
  const toggleLike = useFeedStore((state) => state.toggleLike)
  const isLiked = useFeedStore((state) => state.likedPostIds.has(post.id))
  const likeCount = post.likeCount + (isLiked ? 1 : 0)

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
    >
      <Card variant="ghost" className="rounded-none border-x-0 border-t-0 shadow-none ring-0">
        <CardHeader className="grid-cols-[auto_1fr] gap-3">
          <Avatar
            name={post.author.name}
            src={post.author.avatarUrl}
            size="sm"
          />
          <div className="space-y-0.5">
            <CardTitle className="text-body-md">{post.author.name}</CardTitle>
            <p className="text-body-sm text-muted-foreground">
              @{post.author.handle} · {formatRelativeTime(post.createdAt)}
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="text-body-md leading-relaxed text-foreground">{post.content}</p>
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt=""
              className="w-full rounded-xl object-cover"
              loading="lazy"
            />
          ) : null}
        </CardContent>

        <CardFooter className="gap-1 border-t-0 bg-transparent">
          <Button
            type="button"
            variant={isLiked ? 'secondary' : 'ghost'}
            size="sm"
            aria-pressed={isLiked}
            onClick={() => toggleLike(post.id)}
          >
            <Heart className="size-4" aria-hidden />
            {likeCount}
          </Button>
          <Button type="button" variant="ghost" size="sm" aria-label="댓글">
            <MessageCircle className="size-4" aria-hidden />
            {post.commentCount}
          </Button>
        </CardFooter>
      </Card>
    </motion.article>
  )
}
