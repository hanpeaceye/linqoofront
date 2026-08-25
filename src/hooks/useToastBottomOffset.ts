import { useEffect } from 'react'

import { useToastStore } from '@/store/ui/toast.store'

/**
 * 화면 하단을 차지하는 UI(채팅바 등)가 있는 페이지에서, 스낵바가 그 위로 비켜 뜨게 한다.
 * offset 에는 키보드 높이까지 포함한 "바닥에서 비워둘 높이" 를 넘긴다.
 * 언마운트되면 기본값(하단 내비 기준)으로 돌아간다.
 */
export function useToastBottomOffset(offset: number | null) {
  const setBottomOffset = useToastStore((state) => state.setBottomOffset)

  useEffect(() => {
    setBottomOffset(offset)
    return () => setBottomOffset(null)
  }, [offset, setBottomOffset])
}
