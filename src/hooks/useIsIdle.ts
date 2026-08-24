import { useEffect, useState } from 'react'

/**
 * 값이 delayMs 동안 바뀌지 않았는지.
 * 입력 도중에 오류 문구를 띄우지 않기 위해 쓴다 — 타이핑을 멈춘 뒤에야 true 가 된다.
 */
export function useIsIdle(value: string, delayMs = 2000): boolean {
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    setIdle(false)
    if (value.length === 0) return

    const timer = window.setTimeout(() => setIdle(true), delayMs)
    return () => window.clearTimeout(timer)
  }, [value, delayMs])

  return idle
}
