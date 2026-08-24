import { Newspaper } from 'lucide-react'

import { EmptyState } from '@/components/ui/empty-state'
import { PageLoading } from '@/components/common/Loading'

import { FeedCard } from '@/components/home/FeedCard'
import { FeedComposer } from '@/components/home/FeedComposer'
import { useFeedQuery } from '@/hooks/home/useFeedQuery'

export function FeedPage() {
  const { data, isLoading, isError } = useFeedQuery()

  if (isLoading) {
    return <PageLoading label="피드를 불러오는 중..." />
  }

  if (isError) {
    return (
      <EmptyState
        icon={Newspaper}
        title="피드를 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  if (!data?.length) {
    return (
      <>
        <FeedComposer />
        <EmptyState
          icon={Newspaper}
          className="min-h-[32dvh]"
          title="아직 게시물이 없습니다"
          description="첫 게시물을 작성해 보세요."
        />
      </>
    )
  }

  return (
    <section aria-label="피드">
      <FeedComposer />
      {data.map((post, index) => (
        <FeedCard key={post.id} post={post} index={index} />
      ))}
    </section>
  )
}
