import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import { sendMessage } from '@/services/messages/message.service'
import type { MessageWithSender } from '@/types/message.types'

type SendInput = {
  roomId: string
  sender: { id: string; nickname: string; avatarUrl?: string }
  content: string
}

/**
 * 메시지 전송.
 * 보낸 메시지는 화면 로컬 state 가 아니라 쿼리 캐시에 들어간다 —
 * 낙관적으로 먼저 그리고, 서버(지금은 목) 응답으로 확정한다.
 */
export function useSendMessage(roomId: string) {
  const queryClient = useQueryClient()
  const key = queryKeys.roomMessages(roomId)

  return useMutation({
    mutationFn: (input: SendInput) =>
      sendMessage({ roomId: input.roomId, senderId: input.sender.id, content: input.content }),

    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<MessageWithSender[]>(key)

      const optimistic: MessageWithSender = {
        id: `pending-${Date.now()}`,
        roomId: input.roomId,
        senderId: input.sender.id,
        senderName: input.sender.nickname,
        senderAvatarUrl: input.sender.avatarUrl,
        content: input.content,
        type: 'text',
        createdAt: new Date().toISOString(),
      }
      queryClient.setQueryData<MessageWithSender[]>(key, [...(previous ?? []), optimistic])

      return { previous }
    },

    onError: (_error, _input, context) => {
      // 실패하면 보내기 전 상태로 되돌린다.
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },

    onSuccess: (messages) => {
      queryClient.setQueryData(key, messages)
      // 방 목록의 마지막 메시지도 다시 읽어온다.
      queryClient.invalidateQueries({ queryKey: queryKeys.rooms })
    },
  })
}
