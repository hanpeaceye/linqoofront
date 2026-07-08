import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

import { cn } from '@/utils/cn'

const spinnerVariants = cva('animate-spin text-brand', {
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-8',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

function Spinner({
  className,
  size,
  ...props
}: ComponentProps<'svg'> & VariantProps<typeof spinnerVariants>) {
  return (
    <Loader2
      role="status"
      aria-label="로딩 중"
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
}

function LoadingDots({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="로딩 중"
      className={cn('inline-flex items-center gap-1', className)}
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="size-1.5 animate-pulse rounded-full bg-brand"
          style={{ animationDelay: `${index * 150}ms` }}
        />
      ))}
    </div>
  )
}

type LoadingOverlayProps = {
  label?: string
  className?: string
}

function LoadingOverlay({ label = '불러오는 중...', className }: LoadingOverlayProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-40 flex-col items-center justify-center gap-3 px-page-x py-page-y',
        className,
      )}
    >
      <Spinner size="lg" />
      <p className="text-body-sm text-muted-foreground">{label}</p>
    </div>
  )
}

function PageLoading({ label = '불러오는 중...' }: { label?: string }) {
  return (
    <section className="flex min-h-[50dvh] items-center justify-center">
      <LoadingOverlay label={label} />
    </section>
  )
}

export { Spinner, LoadingDots, LoadingOverlay, PageLoading, spinnerVariants }
