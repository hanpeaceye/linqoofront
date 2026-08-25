import { useMemo, useState } from 'react'

import { FloorPicker } from '@/components/home/FloorPicker'
import { PlazaChatBar } from '@/components/home/PlazaChatPanel'
import { PlazaHud } from '@/components/home/PlazaHud'
import { PlazaMenuFab } from '@/components/home/PlazaMenuFab'
import { PlazaNpcMarker } from '@/components/home/PlazaNpcMarker'
import { PlazaSelfMarker } from '@/components/home/PlazaSelfMarker'
import { PlazaStage, StageObject } from '@/components/home/PlazaStage'
import { PlazaTableListSheet, PlazaTableSheet } from '@/components/home/PlazaTableSheet'
import { PlazaTableMarker } from '@/components/home/PlazaTableMarker'
import { PlazaUserMarker } from '@/components/home/PlazaUserMarker'
import { PlazaUserMenuPopover } from '@/components/home/PlazaUserMenuPopover'
import { FloatingNavBar } from '@/components/common/FloatingNavBar'
import { toast } from '@/components/common/Toast'
import { BOTTOM_NAV_ITEMS } from '@/constants/navigation'
import { useSession } from '@/hooks/auth/useSession'
import { usePlazaSpeechBubbles } from '@/hooks/home/usePlazaSpeechBubbles'
import { getPlazaChatMessagesByFloorId } from '@/mocks/plaza-chat.mock'
import { getFloorById, getNpcsByFloor, getTablesByFloor } from '@/mocks/plaza-floors.mock'
import { getPlazaUsersByFloorId, type PlazaUser } from '@/mocks/plaza.mock'
import { CURRENT_USER_ID } from '@/mocks/users.mock'
import { usePlazaStore } from '@/store/home/plaza.store'
import type { PlazaNpc, PlazaTable } from '@/types/plaza.types'

export function HomePage() {
  const { floorId, selfPosition, points, setFloor, moveTo } = usePlazaStore()
  const { speechBubbles, showSpeechBubble } = usePlazaSpeechBubbles()
  const { user } = useSession()
  // 프로필에서 닉네임을 바꾸면 광장의 내 캐릭터·말풍선에도 바로 반영된다.
  const myName = user?.nickname ?? '나'

  const [floorPickerOpen, setFloorPickerOpen] = useState(false)
  const [tableListOpen, setTableListOpen] = useState(false)
  const [selectedTable, setSelectedTable] = useState<PlazaTable | null>(null)
  const [selectedUser, setSelectedUser] = useState<PlazaUser | null>(null)
  const [navOpen, setNavOpen] = useState(false)
  const [menuHighlight, setMenuHighlight] = useState(false)
  const [draft, setDraft] = useState('')

  const floor = useMemo(() => getFloorById(floorId), [floorId])
  const tables = useMemo(() => getTablesByFloor(floorId), [floorId])
  const npcs = useMemo(() => getNpcsByFloor(floorId), [floorId])
  const users = useMemo(() => getPlazaUsersByFloorId(floorId), [floorId])

  const [messages, setMessages] = useState(() => getPlazaChatMessagesByFloorId(floorId))

  function handleFloorChange(nextFloorId: typeof floorId) {
    if (nextFloorId === floorId) return
    setFloor(nextFloorId)
    setSelectedUser(null)
    setSelectedTable(null)
    setMessages(getPlazaChatMessagesByFloorId(nextFloorId))
  }

  function handleSendMessage() {
    const trimmed = draft.trim()
    if (!trimmed) return

    setMessages((prev) => [
      ...prev,
      { id: `local-${Date.now()}`, userId: CURRENT_USER_ID, name: myName, message: trimmed, time: '방금' },
    ])
    showSpeechBubble(CURRENT_USER_ID, trimmed)
    setDraft('')
  }

  function handleNpcSelect(npc: PlazaNpc) {
    if (npc.line) showSpeechBubble(npc.id, npc.line)
  }

  function handleEnterTable(table: PlazaTable) {
    setSelectedTable(null)
    setTableListOpen(false)
    moveTo({ x: table.x, y: table.y })
    toast.info(`${table.game} 테이블`, `${table.label} 입장 — 그룹방 UI는 연결 예정입니다.`)
  }

  return (
    <section
      aria-label={`${floor.name} 광장`}
      className="flex h-dvh w-full flex-col"
    >
      <div className="relative min-h-0 flex-1">
        <PlazaStage
          floor={floor}
          self={selfPosition}
          onMove={(position) => {
            setSelectedUser(null)
            moveTo(position)
          }}
          className="absolute inset-0"
          overlay={
            <>
              <PlazaHud
                floor={floor}
                points={points}
                onOpenFloorPicker={() => setFloorPickerOpen(true)}
              />
              <PlazaMenuFab
                tableCount={tables.length}
                onOpenTables={() => setTableListOpen(true)}
                onCreateTable={() =>
                  toast.info('방 만들기', '빈 테이블로 이동해 방을 여는 흐름으로 연결됩니다.')
                }
                className="absolute right-4 bottom-4 z-40"
              />
              {/* 트리거는 채팅바 안에 있다 — 광장 하단에 떠 있는 요소를 늘리지 않기 위해 */}
              <FloatingNavBar
                items={BOTTOM_NAV_ITEMS}
                position="absolute"
                showTrigger={false}
                open={navOpen}
                onOpenChange={setNavOpen}
                onCollapsed={() => {
                  setMenuHighlight(true)
                  window.setTimeout(() => setMenuHighlight(false), 1400)
                }}
              />
            </>
          }
        >
          {npcs.map((npc) => (
            <StageObject key={npc.id} x={npc.x} y={npc.y}>
              <PlazaNpcMarker
                npc={npc}
                speechBubble={speechBubbles[npc.id]}
                onSelect={handleNpcSelect}
              />
            </StageObject>
          ))}

          {tables.map((table) => (
            <StageObject key={table.id} x={table.x} y={table.y}>
              <PlazaTableMarker table={table} onSelect={setSelectedTable} />
            </StageObject>
          ))}

          {users.map((user) => (
            <StageObject key={user.id} x={user.x} y={user.y}>
              <PlazaUserMarker
                user={user}
                speechBubble={speechBubbles[user.id]}
                onSelect={(next) => setSelectedUser((prev) => (prev?.id === next.id ? null : next))}
                isSelected={selectedUser?.id === user.id}
              />
            </StageObject>
          ))}

          <PlazaSelfMarker
            name={myName}
            position={selfPosition}
            speechBubble={speechBubbles[CURRENT_USER_ID]}
          />

          {selectedUser ? (
            <PlazaUserMenuPopover user={selectedUser} onClose={() => setSelectedUser(null)} />
          ) : null}
        </PlazaStage>
      </div>

      <PlazaChatBar
        messages={messages}
        message={draft}
        onMessageChange={setDraft}
        onSend={handleSendMessage}
        onOpenMenu={() => setNavOpen(true)}
        menuHighlight={menuHighlight}
      />

      <FloorPicker
        open={floorPickerOpen}
        onOpenChange={setFloorPickerOpen}
        currentFloorId={floorId}
        onSelect={handleFloorChange}
      />

      <PlazaTableListSheet
        open={tableListOpen}
        onOpenChange={setTableListOpen}
        floorName={floor.name}
        tables={tables}
        onSelect={setSelectedTable}
      />

      <PlazaTableSheet
        table={selectedTable}
        onOpenChange={(open) => !open && setSelectedTable(null)}
        onEnter={handleEnterTable}
      />

    </section>
  )
}
