import { useEffect } from 'react'
import { AlertTriangle, Check, Info, X, XCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

import { useKeyboardInset } from '@/hooks/useKeyboardInset'
import { useToastStore, type ToastItem, type ToastVariant } from '@/store/ui/toast.store'
import { cn } from '@/utils/cn'

const DEFAULT_DURATION = 4000

const TOAST_ICON: Record<ToastVariant, LucideIcon> = {
  default: Info,
  success: Check,
  // 닫기 버튼이 X 라서, 에러 배지는 XCircle 로 구분한다.
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

/**
 * 카드 자체는 불투명한 표면 하나로 두고, 색은 아이콘 배지에만 쓴다.
 * 배경을 반투명 컬러로 깔면 아래 화면이 그대로 비쳐서 지저분해진다.
 */
const TOAST_TONE: Record<ToastVariant, string> = {
  default: 'bg-foreground/8 text-foreground',
  success: 'bg-success/15 text-success',
  error: 'bg-destructive/15 text-destructive',
  warning: 'bg-warning/15 text-warning',
  info: 'bg-info/15 text-info',
}

function ToastCard({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((state) => state.dismiss)
  const variant = toast.variant ?? 'default'
  const Icon = TOAST_ICON[variant]

  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(toast.id), toast.duration ?? DEFAULT_DURATION)
    return () => window.clearTimeout(timer)
  }, [dismiss, toast.duration, toast.id])

  return (
    <motion.div
      layout
      // 에러만 즉시 읽어주고(assertive), 나머지는 흐름을 끊지 않는다.
      role={variant === 'error' ? 'alert' : 'status'}
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97, transition: { duration: 0.14, ease: 'easeIn' } }}
      transition={{ type: 'spring', stiffness: 520, damping: 38 }}
      // 닫기 버튼 외에도 아래로 밀거나 카드를 탭하면 닫힌다
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.55 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 32 || info.velocity.y > 500) dismiss(toast.id)
      }}
      onClick={() => dismiss(toast.id)}
      className={cn(
        'pointer-events-auto flex w-full cursor-pointer items-center gap-3 select-none',
        'rounded-2xl border border-border/70 bg-surface-raised px-3.5 py-3 shadow-elevation-lg',
      )}
    >
      <span
        aria-hidden
        className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', TOAST_TONE[variant])}
      >
        <Icon className="size-4" strokeWidth={2.5} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-body-sm font-medium text-foreground">{toast.title}</p>
        {toast.description ? (
          <p className="mt-0.5 line-clamp-2 text-caption text-muted-foreground">
            {toast.description}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        aria-label="닫기"
        // 버튼을 누를 때 카드 드래그가 시작되지 않게 포인터 이벤트를 여기서 끊는다.
        onPointerDownCapture={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation()
          dismiss(toast.id)
        }}
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground',
          'transition-colors hover:bg-foreground/8 hover:text-foreground',
          'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        )}
      >
        <X className="size-4" aria-hidden />
      </button>
    </motion.div>
  )
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)
  const bottomOffset = useToastStore((state) => state.bottomOffset)
  const keyboardInset = useKeyboardInset()

  // 하단을 차지하는 UI 를 가진 화면은 스스로 높이를 알려준다(키보드까지 포함해서).
  // 그런 화면이 아니면 키보드, 그마저 없으면 하단 내비 기준으로 띄운다.
  const reserved =
    bottomOffset != null
      ? `${bottomOffset}px`
      : keyboardInset > 0
        ? `${keyboardInset}px`
        : 'calc(var(--nav-height) + env(safe-area-inset-bottom))'

  return (
    // AnimatePresence 가 퇴장 애니메이션을 돌려야 하므로 비어 있어도 컨테이너는 남긴다.
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] mx-auto flex max-w-[420px] flex-col-reverse gap-2 px-page-x"
      style={{ paddingBottom: `calc(${reserved} + var(--space-3))` }}
    >
      <AnimatePresence initial={false}>
        {toasts.map((item) => (
          <ToastCard key={item.id} toast={item} />
        ))}
      </AnimatePresence>
    </div>
  )
}
