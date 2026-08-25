import { useState } from 'react'

import { useCurrentUser } from '@/hooks/auth/useCurrentUser'
import { useRoomMessagesQuery } from '@/hooks/messages/useRoomMessagesQuery'
import { useSendMessage } from '@/hooks/messages/useSendMessage'
import { useStickToBottom } from '@/hooks/useStickToBottom'

/**
 * 방 하나의 채팅 상태.
 * 메시지 목록(서버 상태)·입력값(UI 상태)·스크롤 추적을 한 곳에 모아, 1:1 방과 그룹 방이
 * 같은 규칙으로 동작하게 한다. 보낸 메시지는 컴포넌트가 아니라 쿼리 캐시에 쌓인다.
 */
export function useRoomChat<T extends HTMLElement>(roomId: string) {
  const { currentUser } = useCurrentUser()
  const { data: messages, isPending } = useRoomMessagesQuery(roomId)
  const send = useSendMessage(roomId)
  const [draft, setDraft] = useState('')
  const scroll = useStickToBottom<T>(messages)

  function handleSend() {
    const content = draft.trim()
    if (!content || !currentUser) return

    // 내가 보낸 메시지는 지난 대화를 읽던 중이라도 따라 내려간다.
    scroll.stickToBottom()
    send.mutate({ roomId, sender: currentUser, content })
    setDraft('')
  }

  return {
    messages: messages ?? [],
    isPending,
    draft,
    setDraft,
    send: handleSend,
    isSending: send.isPending,
    scroll,
  }
}
