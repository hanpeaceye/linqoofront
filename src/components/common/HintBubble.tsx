import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type HintBubbleProps = {
  open: boolean
  onClose: () => void
  children: ReactNode
  icon?: ReactNode
  /** 캐럿이 가리킬 가로 위치 (0~1). 지정하지 않으면 캐럿 없이 뜬다. */
  caretAt?: number
  /** 자동으로 닫히기까지의 시간. 0이면 자동으로 닫지 않는다. */
  autoDismissMs?: number
  /** 값이 바뀌면 자동 닫힘 타이머만 다시 시작한다(같은 안내를 다시 눌렀을 때 깜빡임 방지). */
  resetKey?: number
  className?: string
}

/**
 * 눌린 요소 바로 아래에서 펼쳐지는 인라인 안내 말풍선.
 * 토스트와 달리 화면 밖에서 끼어들지 않고, 자리를 차지하며 열려 아래 내용을 가리지 않는다.
 */
export function HintBubble({
  open,
  onClose,
  children,
  icon,
  caretAt,
  autoDismissMs = 3200,
  resetKey = 0,
  className,
}: HintBubbleProps) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open || autoDismissMs <= 0) return
    const timer = window.setTimeout(onClose, autoDismissMs)
    return () => window.clearTimeout(timer)
  }, [open, autoDismissMs, resetKey, onClose])

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          key="hint"
          role="status"
          aria-live="polite"
          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div
            className={cn(
              'relative mt-2 flex items-start gap-2.5 rounded-xl border border-brand/25 bg-card px-3.5 py-2.5 shadow-elevation-sm',
              className,
            )}
          >
            {caretAt === undefined ? null : (
              <span
                aria-hidden
                className="absolute -top-1 size-2 -translate-x-1/2 rotate-45 border-t border-l border-brand/25 bg-card"
                style={{ left: `${caretAt * 100}%` }}
              />
            )}
            {icon ? <span className="mt-0.5 shrink-0 text-brand">{icon}</span> : null}
            <div className="min-w-0 text-body-sm text-foreground">{children}</div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
