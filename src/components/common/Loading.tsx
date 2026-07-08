export {
  Spinner,
  LoadingDots,
  LoadingOverlay,
  PageLoading,
  spinnerVariants,
} from '@/components/ui/loading'

import { LoadingOverlay, Spinner } from '@/components/ui/loading'
import { cn } from '@/utils/cn'

type InlineLoadingProps = {
  label?: string
  className?: string
}

function InlineLoading({ label, className }: InlineLoadingProps) {
  return (
    <div className={cn('inline-flex items-center gap-2 text-body-sm text-muted-foreground', className)}>
      <Spinner size="sm" />
      {label ? <span>{label}</span> : null}
    </div>
  )
}

function FullscreenLoading({ label = '불러오는 중...' }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-background/70 backdrop-blur-sm">
      <LoadingOverlay label={label} />
    </div>
  )
}

export { InlineLoading, FullscreenLoading }
