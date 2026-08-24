import { useEffect, useState } from 'react'

/** 목표 시각까지 남은 초를 1초마다 갱신한다. target 이 null 이면 0. */
export function useCountdown(targetAt: number | null): number {
  const [remaining, setRemaining] = useState(() => toRemaining(targetAt))

  useEffect(() => {
    setRemaining(toRemaining(targetAt))
    if (targetAt === null) return

    const timer = window.setInterval(() => {
      const next = toRemaining(targetAt)
      setRemaining(next)
      if (next <= 0) window.clearInterval(timer)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [targetAt])

  return remaining
}

function toRemaining(targetAt: number | null): number {
  if (targetAt === null) return 0
  return Math.max(0, Math.ceil((targetAt - Date.now()) / 1000))
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
