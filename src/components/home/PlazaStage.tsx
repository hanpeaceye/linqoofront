import { useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

import type { PlazaFloor, PlazaFloorKind, PlazaPosition } from '@/types/plaza.types'
import { cn } from '@/utils/cn'

type FloorTheme = {
  /** 벽/하늘이 끝나고 바닥이 시작되는 높이(%) */
  horizon: number
  wall: string
  floor: string
  grid: string
  glow: string
}

/** 층마다 모양은 다르지만 구성(벽·바닥·소실점)은 동일하게 유지한다. */
export const FLOOR_THEME: Record<PlazaFloorKind, FloorTheme> = {
  indoor: {
    horizon: 38,
    wall: 'linear-gradient(to bottom, oklch(0.94 0.02 275), oklch(0.89 0.03 275))',
    floor: 'linear-gradient(to bottom, oklch(0.87 0.03 70), oklch(0.79 0.04 60))',
    grid: 'oklch(0.55 0.05 60 / 22%)',
    glow: 'radial-gradient(ellipse at 50% 42%, oklch(0.98 0.02 90 / 55%) 0%, transparent 60%)',
  },
  basement: {
    horizon: 36,
    wall: 'linear-gradient(to bottom, oklch(0.32 0.03 285), oklch(0.26 0.04 285))',
    floor: 'linear-gradient(to bottom, oklch(0.34 0.03 285), oklch(0.24 0.03 285))',
    grid: 'oklch(0.72 0.14 300 / 30%)',
    glow: 'radial-gradient(ellipse at 50% 40%, oklch(0.62 0.18 300 / 40%) 0%, transparent 62%)',
  },
  rooftop: {
    horizon: 44,
    wall: 'linear-gradient(to bottom, oklch(0.24 0.06 275), oklch(0.36 0.08 285))',
    floor: 'linear-gradient(to bottom, oklch(0.42 0.03 280), oklch(0.32 0.03 280))',
    grid: 'oklch(0.85 0.05 280 / 20%)',
    glow: 'radial-gradient(ellipse at 50% 46%, oklch(0.75 0.12 60 / 35%) 0%, transparent 60%)',
  },
  outdoor: {
    horizon: 40,
    wall: 'linear-gradient(to bottom, oklch(0.86 0.07 235), oklch(0.93 0.04 220))',
    floor: 'linear-gradient(to bottom, oklch(0.82 0.09 150), oklch(0.72 0.10 150))',
    grid: 'oklch(0.45 0.08 150 / 22%)',
    glow: 'radial-gradient(ellipse at 50% 44%, oklch(0.98 0.05 100 / 50%) 0%, transparent 58%)',
  },
}

/** y 가 클수록(카메라에 가까울수록) 크게 그린다. */
export const depthScale = (y: number) => 0.74 + (y / 100) * 0.42

type StageObjectProps = PlazaPosition & {
  children: ReactNode
  /** 같은 깊이에서 앞에 그리고 싶을 때 */
  zBoost?: number
  className?: string
}

/** 좌표를 화면에 얹고 깊이에 따라 크기·순서를 정하는 공통 래퍼 */
export function StageObject({ x, y, children, zBoost = 0, className }: StageObjectProps) {
  return (
    <div
      className={cn('absolute', className)}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        zIndex: Math.round(y * 10) + zBoost,
        transform: 'translate(-50%, -100%)',
      }}
    >
      <div style={{ transform: `scale(${depthScale(y)})`, transformOrigin: '50% 100%' }}>
        {children}
      </div>
    </div>
  )
}

type PlazaStageProps = {
  floor: PlazaFloor
  self: PlazaPosition
  onMove: (position: PlazaPosition) => void
  children: ReactNode
  /** 무대 위에 고정으로 얹히는 HUD·FAB 등 */
  overlay?: ReactNode
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * 시점 고정 2.5D 무대.
 * 벽(위) + 원근 바닥(아래)으로 공간감을 만들고, 바닥을 탭하면 그 지점으로 이동한다.
 */
export function PlazaStage({
  floor,
  self,
  onMove,
  children,
  overlay,
  className,
}: PlazaStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [hasMoved, setHasMoved] = useState(false)
  const theme = FLOOR_THEME[floor.kind]

  function handleFloorClick(event: React.MouseEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    if (y < theme.horizon + 3) return

    setHasMoved(true)
    onMove({ x: clamp(x, 6, 94), y: clamp(y, theme.horizon + 3, 94) })
  }

  return (
    // isolate: 무대 내부 z-index 가 헤더·하단탭 위로 올라오지 않도록 스택 문맥을 가둔다
    <div ref={stageRef} className={cn('relative isolate overflow-hidden', className)}>
      <div aria-hidden className="absolute inset-x-0 top-0" style={{ height: `${theme.horizon}%`, background: theme.wall }}>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `repeating-linear-gradient(to right, ${theme.grid} 0 1px, transparent 1px 14%)`,
          }}
        />
      </div>

      <div
        role="presentation"
        onClick={handleFloorClick}
        className="absolute inset-x-0 bottom-0 cursor-pointer"
        style={{ top: `${theme.horizon}%`, background: theme.floor }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ maskImage: 'linear-gradient(to bottom, black 55%, transparent)' }}
        >
          <div
            className="absolute -inset-x-1/2 top-0 bottom-0"
            style={{
              transform: 'perspective(360px) rotateX(62deg)',
              transformOrigin: '50% 0%',
              backgroundImage: `repeating-linear-gradient(to right, ${theme.grid} 0 1px, transparent 1px 56px), repeating-linear-gradient(to bottom, ${theme.grid} 0 1px, transparent 1px 56px)`,
            }}
          />
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: theme.glow }} />

      {/* 바닥 탭 위치 표시 — 실제로 탭했을 때만 */}
      {hasMoved ? (
      <motion.span
        key={`${self.x}-${self.y}`}
        aria-hidden
        initial={{ opacity: 0.7, scale: 0.4 }}
        animate={{ opacity: 0, scale: 1.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="pointer-events-none absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand"
        style={{ left: `${self.x}%`, top: `${self.y}%`, zIndex: 5 }}
      />
      ) : null}

      {children}
      {overlay}
    </div>
  )
}
