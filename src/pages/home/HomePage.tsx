import { useState } from 'react'
import { DoorOpen, MessageSquarePlus, Sparkles } from 'lucide-react'

import { MetaversePlaza } from '@/components/home/MetaversePlaza'
import { NearbyRoomsPanel } from '@/components/home/NearbyRoomsPanel'
import { PlazaActionButton } from '@/components/home/PlazaActionButton'
import { PlazaChatBar, PlazaChatPanel } from '@/components/home/PlazaChatPanel'
import { PlazaUserMenuSheet } from '@/components/home/PlazaUserMenuSheet'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  Button,
} from '@/components/common'
import type { PlazaUser } from '@/mocks/plaza.mock'
import { mockPlazaChatMessages } from '@/mocks/plaza-chat.mock'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import { usePlazaSpeechBubbles } from '@/hooks/home/usePlazaSpeechBubbles'
import { toast } from '@/components/common/Toast'

export function HomePage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [roomsOpen, setRoomsOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<PlazaUser | null>(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [messages, setMessages] = useState(mockPlazaChatMessages)
  const [draft, setDraft] = useState('')
  const { speechBubbles, showSpeechBubble } = usePlazaSpeechBubbles()

  const handleUserSelect = (user: PlazaUser) => {
    setSelectedUser(user)
    setUserMenuOpen(true)
  }

  const handleSendMessage = () => {
    const trimmed = draft.trim()
    if (!trimmed) return

    setMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        userId: CURRENT_USER_ID,
        name: '민지',
        message: trimmed,
        time: '방금',
      },
    ])
    showSpeechBubble(CURRENT_USER_ID, trimmed)
    setDraft('')
  }

  return (
    <section
      aria-label="메타버스 광장"
      className="flex h-[calc(100dvh-var(--nav-height))] w-full flex-col"
    >
      <div className="relative min-h-0 flex-1">
        <MetaversePlaza
          onlineCount={128}
          speechBubbles={speechBubbles}
          onUserSelect={handleUserSelect}
          className="absolute inset-0"
        >
          <div className="absolute right-4 bottom-4 z-20 flex flex-col items-end gap-3">
            <PlazaActionButton
              icon={<DoorOpen className="size-5" aria-hidden />}
              label="근처 채팅방"
              variant="secondary"
              onClick={() => setRoomsOpen(true)}
            />
            <PlazaActionButton
              icon={<MessageSquarePlus className="size-5" aria-hidden />}
              label="채팅방 만들기"
              variant="outline"
              onClick={() => setCreateOpen(true)}
            />
          </div>
        </MetaversePlaza>
      </div>

      <PlazaChatBar
        messages={messages}
        message={draft}
        onMessageChange={setDraft}
        onSend={handleSendMessage}
        onExpandChat={() => setChatOpen(true)}
      />

      <PlazaUserMenuSheet
        user={selectedUser}
        open={userMenuOpen}
        onOpenChange={setUserMenuOpen}
      />

      <BottomSheet open={chatOpen} onOpenChange={setChatOpen}>
        <BottomSheetContent className="max-h-[75dvh]">
          <BottomSheetHeader>
            <BottomSheetTitle>광장 채팅</BottomSheetTitle>
            <BottomSheetDescription>실시간 대화 UI 예시</BottomSheetDescription>
          </BottomSheetHeader>
          <PlazaChatPanel
            messages={messages}
            message={draft}
            onMessageChange={setDraft}
            onSend={handleSendMessage}
          />
        </BottomSheetContent>
      </BottomSheet>

      <BottomSheet open={roomsOpen} onOpenChange={setRoomsOpen}>
        <BottomSheetContent className="max-h-[70dvh]">
          <BottomSheetHeader>
            <BottomSheetTitle>근처 채팅방</BottomSheetTitle>
            <BottomSheetDescription>광장 주변에서 활동 중인 채팅방</BottomSheetDescription>
          </BottomSheetHeader>
          <NearbyRoomsPanel onRoomClick={() => setRoomsOpen(false)} />
        </BottomSheetContent>
      </BottomSheet>

      <BottomSheet open={createOpen} onOpenChange={setCreateOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>채팅방 만들기</BottomSheetTitle>
            <BottomSheetDescription>
              새 채팅방을 만들어 친구들을 초대하세요. (UI 예시)
            </BottomSheetDescription>
          </BottomSheetHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-4">
              <DoorOpen className="size-8 text-brand" aria-hidden />
              <div>
                <p className="text-body-md font-medium text-foreground">나만의 공간</p>
                <p className="text-body-sm text-muted-foreground">공개 / 비공개, 최대 20명</p>
              </div>
            </div>
            <p className="text-body-sm text-muted-foreground">
              방 이름, 태그, 썸네일 설정은 API 연결 후 제공됩니다.
            </p>
          </div>
          <BottomSheetFooter>
            <Button
              variant="brand"
              fullWidth
              onClick={() => {
                toast.success('채팅방 만들기', '실제 생성 기능은 추후 연결됩니다.')
                setCreateOpen(false)
              }}
            >
              <Sparkles className="size-4" aria-hidden />
              채팅방 만들기
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </section>
  )
}
