import { useEffect, useState } from 'react'

import { useMockKeyboardStore } from '@/store/dev/mock-keyboard.store'

/**
 * 키보드가 가린 높이.
 * 실기기는 visualViewport 로 실제 값을 읽고,
 * 데스크톱에서는 개발용 키보드 시뮬레이터 값을 대신 쓴다(레이아웃 반응은 동일).
 */
export function useKeyboardInset() {
  const [keyboardInset, setKeyboardInset] = useState(0)
  const mockInset = useMockKeyboardStore((state) =>
    state.enabled && state.visible ? state.height : 0,
  )

  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return

    const updateInset = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
      setKeyboardInset(inset)
    }

    updateInset()
    viewport.addEventListener('resize', updateInset)
    viewport.addEventListener('scroll', updateInset)

    return () => {
      viewport.removeEventListener('resize', updateInset)
      viewport.removeEventListener('scroll', updateInset)
    }
  }, [])

  return mockInset || keyboardInset
}
