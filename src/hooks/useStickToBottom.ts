import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'

/** 이 거리 안에 있으면 "바닥을 보고 있다" 로 친다 */
const NEAR_BOTTOM_PX = 80

/**
 * 새 메시지가 오면 스크롤을 맨 아래로 따라 붙인다.
 * 위로 올려 지난 대화를 읽는 중일 때는 끌어내리지 않는다(바닥 근처였을 때만 따라간다).
 */
export function useStickToBottom<T extends HTMLElement>(dependency: unknown) {
  const ref = useRef<T>(null)
  const stuckRef = useRef(true)

  const scrollToBottom = useCallback(() => {
    const node = ref.current
    if (node) node.scrollTop = node.scrollHeight
  }, [])

  const handleScroll = useCallback(() => {
    const node = ref.current
    if (!node) return
    stuckRef.current = node.scrollHeight - node.scrollTop - node.clientHeight <= NEAR_BOTTOM_PX
  }, [])

  // 새 말풍선의 높이까지 반영된 뒤 내려야 해서 layout effect 로 둔다.
  useLayoutEffect(() => {
    if (stuckRef.current) scrollToBottom()
  }, [dependency, scrollToBottom])

  // 키보드가 올라와 목록 높이가 줄어들 때도 바닥을 유지한다.
  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new ResizeObserver(() => {
      if (stuckRef.current) scrollToBottom()
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [scrollToBottom])

  /**
   * 다음 갱신을 무조건 따라가게 한다.
   * 내가 보낸 메시지는 지난 대화를 읽던 중이라도 바닥으로 내려가야 해서,
   * 전송 직전에 호출하면 갱신 뒤 layout effect 가 바닥으로 붙인다.
   */
  const stickToBottom = useCallback(() => {
    stuckRef.current = true
  }, [])

  return { ref, onScroll: handleScroll, stickToBottom }
}
