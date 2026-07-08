import { useMemo, useState } from 'react'
import { DoorOpen, Sparkles } from 'lucide-react'

import { MetaversePlaza } from '@/components/home/MetaversePlaza'
import { NearbyRoomsPanel } from '@/components/home/NearbyRoomsPanel'
import { PlazaRoomFabGroup } from '@/components/home/PlazaRoomFabGroup'
import { PlazaChatBar, PlazaChatPanel } from '@/components/home/PlazaChatPanel'
import { PlazaServerPicker } from '@/components/home/PlazaServerPicker'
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
import {
  getPlazaServerById,
  getPlazaUsersByServerId,
} from '@/mocks/plaza-servers.mock'
import { getPlazaChatMessagesByServerId } from '@/mocks/plaza-chat.mock'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import { usePlazaSpeechBubbles } from '@/hooks/home/usePlazaSpeechBubbles'
import { usePlazaStore } from '@/store/home/plaza.store'
import { toast } from '@/components/common/Toast'

export function HomePage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [roomsOpen, setRoomsOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [serverPickerOpen, setServerPickerOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<PlazaUser | null>(null)
  const [draft, setDraft] = useState('')
  const { selectedPlazaId, setSelectedPlazaId } = usePlazaStore()
  const { speechBubbles, showSpeechBubble } = usePlazaSpeechBubbles()

  const currentPlaza = useMemo(
    () => getPlazaServerById(selectedPlazaId) ?? getPlazaServerById('plaza-gangnam')!,
    [selectedPlazaId],
  )
  const plazaUsers = useMemo(
    () => getPlazaUsersByServerId(selectedPlazaId),
    [selectedPlazaId],
  )
  const [messages, setMessages] = useState(() =>
    getPlazaChatMessagesByServerId(selectedPlazaId),
  )

  const handleUserSelect = (user: PlazaUser) => {
    setSelectedUser((prev) => (prev?.id === user.id ? null : user))
  }

  const handlePlazaChange = (plazaId: string) => {
    if (plazaId === selectedPlazaId) return

    setSelectedPlazaId(plazaId)
    setSelectedUser(null)
    setMessages(getPlazaChatMessagesByServerId(plazaId))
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
          plaza={currentPlaza}
          users={plazaUsers}
          speechBubbles={speechBubbles}
          onUserSelect={handleUserSelect}
          selectedUser={selectedUser}
          onUserMenuClose={() => setSelectedUser(null)}
          onOpenServerPicker={() => setServerPickerOpen(true)}
          className="absolute inset-0"
        >
          <PlazaRoomFabGroup
            activeRoomCount={currentPlaza.activeRoomCount}
            onOpenRooms={() => setRoomsOpen(true)}
            onCreateRoom={() => setCreateOpen(true)}
            className="absolute right-4 bottom-4 z-20"
          />
        </MetaversePlaza>
      </div>

      <PlazaChatBar
        messages={messages}
        message={draft}
        onMessageChange={setDraft}
        onSend={handleSendMessage}
        onExpandChat={() => setChatOpen(true)}
      />

      <PlazaServerPicker
        open={serverPickerOpen}
        onOpenChange={setServerPickerOpen}
        selectedPlazaId={selectedPlazaId}
        onSelect={handlePlazaChange}
      />

      <BottomSheet open={chatOpen} onOpenChange={setChatOpen}>
        <BottomSheetContent className="max-h-[75dvh]">
          <BottomSheetHeader>
            <BottomSheetTitle>{currentPlaza.landmark} 광장 채팅</BottomSheetTitle>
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
            <BottomSheetDescription>
              {currentPlaza.landmark} 광장 주변에서 활동 중인 채팅방
            </BottomSheetDescription>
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
