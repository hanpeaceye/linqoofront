import { useEffect } from 'react'
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { cva } from 'class-variance-authority'

import { Button } from '@/components/ui/button'
import { useToastStore, type ToastItem } from '@/store/ui/toast.store'
import { cn } from '@/utils/cn'

const toastVariants = cva(
  'pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border p-4 shadow-elevation-md ring-1 transition-all animate-in slide-in-from-top-2 fade-in-0',
  {
    variants: {
      variant: {
        default: 'border-border bg-surface-raised text-foreground ring-border/60',
        success: 'border-success/20 bg-success-muted text-foreground ring-success/10',
        error: 'border-destructive/20 bg-destructive/10 text-foreground ring-destructive/10',
        warning: 'border-warning/20 bg-warning-muted text-foreground ring-warning/10',
        info: 'border-info/20 bg-info-muted text-foreground ring-info/10',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const toastIcons = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
} as const

function ToastItemView({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((state) => state.dismiss)
  const Icon = toastIcons[toast.variant ?? 'default']

  useEffect(() => {
    const duration = toast.duration ?? 4000
    const timer = window.setTimeout(() => dismiss(toast.id), duration)
    return () => window.clearTimeout(timer)
  }, [dismiss, toast.duration, toast.id])

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(toastVariants({ variant: toast.variant }))}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-body-md font-medium">{toast.title}</p>
        {toast.description ? (
          <p className="text-body-sm text-muted-foreground">{toast.description}</p>
        ) : null}
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="닫기"
        onClick={() => dismiss(toast.id)}
      >
        <X className="size-4" aria-hidden />
      </Button>
    </div>
  )
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)

  if (toasts.length === 0) return null

  return (
    <div
      aria-label="알림"
      className="pointer-events-none fixed inset-x-0 top-4 z-[100] mx-auto flex max-w-[390px] flex-col gap-2 px-4"
    >
      {toasts.map((item) => (
        <ToastItemView key={item.id} toast={item} />
      ))}
    </div>
  )
}

export { toastVariants }
