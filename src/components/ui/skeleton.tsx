import type { ComponentProps } from 'react'

import { cn } from '@/utils/cn'

function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('animate-pulse rounded-md bg-muted', className)}
      {...props}
    />
  )
}

function SkeletonAvatar({ className }: { className?: string }) {
  return <Skeleton className={cn('size-10 rounded-full', className)} />
}

function SkeletonText({ className }: { className?: string }) {
  return <Skeleton className={cn('h-4 w-full rounded-sm', className)} />
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-3 rounded-xl border border-border/60 p-4', className)}>
      <div className="flex items-center gap-3">
        <SkeletonAvatar />
        <div className="flex-1 space-y-2">
          <SkeletonText className="w-1/3" />
          <SkeletonText className="w-1/4" />
        </div>
      </div>
      <SkeletonText />
      <SkeletonText className="w-5/6" />
      <Skeleton className="h-40 w-full rounded-lg" />
    </div>
  )
}

export { Skeleton, SkeletonAvatar, SkeletonCard, SkeletonText }
