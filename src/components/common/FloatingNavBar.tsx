import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, Menu } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NavLink } from 'react-router-dom'

import type { BottomNavigationLinkItem } from '@/components/common/BottomNavigation'
import { cn } from '@/utils/cn'

type FloatingNavBarProps = {
  items: BottomNavigationLinkItem[]
  /**
   * fixed: 화면 기준 고정 (일반 탭 화면)
   * absolute: 부모 기준 배치 (광장처럼 하단에 채팅바가 따로 있는 화면)
   */
  position?: 'fixed' | 'absolute'
  /**
   * true 면 펼친 상태로 상주한다(일반 탭 화면 = 탭바 역할).
   * false 면 접힌 알약으로 시작한다(광장 = 화면을 비워야 하는 곳).
   */
  defaultOpen?: boolean
  /** false 면 접힌 상태에서 아무것도 그리지 않는다. 바깥 버튼(예: 채팅바)이 트리거 역할을 한다. */
  showTrigger?: boolean
  /** 바깥에서 열림 상태를 제어할 때 */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** 진입 연출이 끝나 접힌 순간 — 바깥 트리거를 강조할 타이밍 */
  onCollapsed?: () => void
  className?: string
}

/**
 * 화면을 꽉 쓰는 몰입형 화면(메타버스 광장)용 내비게이션.
 * 고정 탭바 대신 작은 버튼만 떠 있다가, 누르면 그 자리에서 탭 바로 펼쳐진다.
 * 트리거는 항상 보이게 둔다 — 숨기면 다른 탭이 있다는 사실 자체가 드러나지 않는다.
 */
export function FloatingNavBar({
  items,
  position = 'fixed',
  defaultOpen = false,
  showTrigger = true,
  open: controlledOpen,
  onOpenChange,
  onCollapsed,
  className,
}: FloatingNavBarProps) {
  const reduceMotion = useReducedMotion()
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const open = controlledOpen ?? uncontrolledOpen

  const setOpen = useCallback(
    (next: boolean) => {
      setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange],
  )
  /**
   * 홈에 들어오면 탭바가 그냥 사라진 것처럼 보인다.
   * 그래서 진입 시 탭바 모양으로 잠깐 펼쳐둔 뒤 메뉴 버튼으로 접는다 —
   * "탭바가 여기로 들어갔다"를 눈으로 따라가게 만드는 게 목적이다.
   */
  // 접힌 채로 시작하는 화면에서만 "펼쳐졌다 접히는" 진입 연출을 재생한다.
  const [intro, setIntro] = useState(!defaultOpen)
  const [highlight, setHighlight] = useState(false)

  useEffect(() => {
    if (reduceMotion || defaultOpen) {
      setIntro(false)
      return
    }
    const collapseTimer = window.setTimeout(() => {
      setIntro(false)
      setHighlight(true)
      onCollapsed?.()
    }, 400)
    return () => window.clearTimeout(collapseTimer)
    // onCollapsed 는 매 렌더 새로 만들어질 수 있어 의존성에서 뺀다(연출은 마운트 시 1회).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultOpen, reduceMotion])

  useEffect(() => {
    if (!highlight) return
    // 접힌 직후 버튼을 잠깐 강조해 시선이 착지할 지점을 못 박는다.
    const timer = window.setTimeout(() => setHighlight(false), 1400)
    return () => window.clearTimeout(timer)
  }, [highlight])

  useEffect(() => {
    if (!open || defaultOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [defaultOpen, open, setOpen])

  const expanded = open || intro

  return (
    <>
      <AnimatePresence>
        {open && !defaultOpen ? (
          <motion.button
            type="button"
            aria-label="메뉴 닫기"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpen(false)}
            className={cn(
              'z-40 cursor-default bg-foreground/15 backdrop-blur-[1px]',
              position === 'fixed' ? 'fixed inset-0' : 'absolute inset-0 z-[1999]',
            )}
          />
        ) : null}
      </AnimatePresence>

      {expanded || showTrigger ? (
      <div
        className={cn(
          'pointer-events-none inset-x-4 bottom-4 flex',
          position === 'fixed' ? 'fixed z-40' : 'absolute z-[2000]',
          className,
        )}
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 700, damping: 42 }}
          className={cn(
            'pointer-events-auto flex items-center gap-1 rounded-full border border-border/60 bg-surface-overlay/95 p-1 shadow-elevation-lg backdrop-blur-md',
            expanded && 'w-full',
            highlight && 'ring-3 ring-brand/40',
          )}
        >
          {expanded ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setIntro(false)
                }}
                aria-label="메뉴 접기"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted active:bg-muted"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>

              <nav aria-label="주요 메뉴" className="flex min-w-0 flex-1 items-center">
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.key}
                      to={item.href}
                      end={item.end}
                      onClick={() => {
                        setOpen(defaultOpen)
                        setIntro(false)
                      }}
                      className={({ isActive }) =>
                        cn(
                          'flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 transition-colors',
                          isActive ? 'text-brand' : 'text-muted-foreground hover:text-foreground',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon className="size-5" aria-hidden strokeWidth={isActive ? 2.4 : 2} />
                          <span className="w-full truncate px-0.5 text-center text-caption">
                            {item.label}
                          </span>
                        </>
                      )}
                    </NavLink>
                  )
                })}
              </nav>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              aria-label="메뉴 펼치기"
              className="flex h-10 items-center gap-2 rounded-full px-3 text-foreground transition-colors hover:bg-muted/50 active:bg-muted/70"
            >
              <Menu className="size-5" aria-hidden />
              <span className="text-body-sm font-medium">메뉴</span>
            </button>
          )}
        </motion.div>
      </div>
      ) : null}
    </>
  )
}
