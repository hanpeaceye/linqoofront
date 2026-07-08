export {
  Skeleton,
  SkeletonAvatar,
  SkeletonCard,
  SkeletonText,
} from '@/components/ui/skeleton'

import { Skeleton, SkeletonAvatar, SkeletonText } from '@/components/ui/skeleton'
import { cn } from '@/utils/cn'

function RoomCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex gap-3 rounded-xl border border-border/70 p-3', className)}>
      <Skeleton className="size-14 shrink-0 rounded-lg" />
      <div className="flex-1 space-y-2">
        <SkeletonText className="w-2/3" />
        <SkeletonText />
        <SkeletonText className="w-1/2" />
      </div>
    </div>
  )
}

function ProfileCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-xl border border-border/70 p-4', className)}>
      <div className="flex items-start gap-3">
        <SkeletonAvatar className="size-12" />
        <div className="flex-1 space-y-2">
          <SkeletonText className="w-1/3" />
          <SkeletonText className="w-1/4" />
          <SkeletonText />
          <SkeletonText className="w-5/6" />
        </div>
        <Skeleton className="h-8 w-16 rounded-md" />
      </div>
    </div>
  )
}

function SearchBarSkeleton({ className }: { className?: string }) {
  return <Skeleton className={cn('h-input w-full rounded-full', className)} />
}

export { RoomCardSkeleton, ProfileCardSkeleton, SearchBarSkeleton }
