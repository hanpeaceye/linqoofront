import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Menu, Send } from 'lucide-react'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { useKeyboardInset } from '@/hooks/useKeyboardInset'
import { useToastBottomOffset } from '@/hooks/useToastBottomOffset'
import type { PlazaChatMessage } from '@/mocks/plaza-chat.mock'
import { cn } from '@/utils/cn'

type PlazaChatMessageListProps = {
  messages: PlazaChatMessage[]
  className?: string
  heightClassName?: string
  /** 새 메시지가 오면 맨 아래로 붙인다 */
  autoScroll?: boolean
}

export function PlazaChatMessageList({
  messages,
  className,
  heightClassName = 'max-h-52',
  autoScroll = false,
}: PlazaChatMessageListProps) {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!autoScroll) return
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [autoScroll, messages])

  return (
    <ul ref={listRef} className={cn('space-y-3 overflow-y-auto', heightClassName, className)}>
      {messages.map((item) => (
        <li key={item.id} className="flex gap-2">
          <Avatar name={item.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="text-body-sm font-medium text-foreground">{item.name}</span>
              <span className="text-caption text-muted-foreground">{item.time}</span>
            </div>
            <p className="text-body-sm text-foreground/90">{item.message}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

type PlazaChatBarProps = {
  messages: PlazaChatMessage[]
  message: string
  onMessageChange: (value: string) => void
  onSend: () => void
  /** 하단 내비 열기. 광장에는 떠 있는 요소가 이미 많아 트리거를 이 바 안에 둔다. */
  onOpenMenu?: () => void
  /** 내비가 여기로 접혔다는 것을 잠깐 강조 */
  menuHighlight?: boolean
}

/**
 * 광장 하단 채팅.
 * 펼치면 모달(바텀시트)로 덮지 않고 이 바 자체가 화면 절반까지 위로 자란다 —
 * 채팅은 광장을 보면서 하는 것이라 뒤를 가리면 안 된다.
 */
export function PlazaChatBar({
  messages,
  message,
  onMessageChange,
  onSend,
  onOpenMenu,
  menuHighlight = false,
}: PlazaChatBarProps) {
  const [expanded, setExpanded] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const keyboardInset = useKeyboardInset()
  const isKeyboardOpen = keyboardInset > 0
  const recentMessages = messages.slice(previewOpen ? -3 : -2)

  // 이 바가 차지한 높이를 스낵바에 알려준다 (광장에는 하단 탭바가 없어 이 바가 바닥이다).
  const barRef = useRef<HTMLDivElement>(null)
  const [barHeight, setBarHeight] = useState(0)

  useEffect(() => {
    const node = barRef.current
    if (!node) return

    const observer = new ResizeObserver(() => setBarHeight(node.offsetHeight))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // 채팅을 펼쳐 바가 화면 절반까지 자라도 스낵바가 중앙까지 따라 올라오진 않게 상한을 둔다.
  useToastBottomOffset(keyboardInset + Math.min(barHeight, 180))

  return (
    <div
      ref={barRef}
      className={cn(
        'shrink-0 border-t border-border/70 bg-surface-overlay/95 backdrop-blur-md',
        isKeyboardOpen && 'shadow-elevation-lg',
        expanded && 'shadow-elevation-lg',
      )}
      // 홈에는 고정 탭바가 없어 이 바가 화면 맨 아래에 닿는다. 홈 인디케이터만큼 띄운다.
      style={
        isKeyboardOpen
          ? { marginBottom: keyboardInset }
          : { paddingBottom: 'env(safe-area-inset-bottom)' }
      }
    >
      {expanded ? (
        <div className="border-b border-border/50">
          <div className="flex items-center justify-between px-4 pt-2 pb-1">
            <span className="text-caption font-semibold">광장 채팅</span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="채팅 접기"
              onClick={() => setExpanded(false)}
              className="text-muted-foreground"
            >
              <ChevronDown className="size-4" aria-hidden />
            </Button>
          </div>
          <PlazaChatMessageList
            messages={messages}
            autoScroll
            className="px-4 pb-3"
            heightClassName="h-[calc(50dvh-7rem)]"
          />
        </div>
      ) : recentMessages.length > 0 ? (
        // 채팅 전체 보기 진입점. 별도 버튼 대신 미리보기 자체를 누르게 한다.
        <div
          role="button"
          tabIndex={0}
          aria-label="광장 채팅 펼치기"
          aria-expanded={false}
          onClick={() => setExpanded(true)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setExpanded(true)
            }
          }}
          className="flex w-full cursor-pointer items-start gap-2 border-b border-border/50 px-4 pt-3 pb-2 text-left transition-colors hover:bg-muted/30 active:bg-muted/50"
        >
          <PlazaChatMessageList
            messages={recentMessages}
            className="min-w-0 flex-1"
            heightClassName={previewOpen ? 'max-h-28' : 'max-h-20'}
          />
          <ChevronUp className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
        </div>
      ) : null}

      <div className="flex items-center gap-1.5 px-3 py-2">
        {onOpenMenu ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="메뉴 열기"
            onClick={onOpenMenu}
            className={cn(
              'shrink-0 text-foreground transition-shadow',
              menuHighlight && 'ring-3 ring-brand/40',
            )}
          >
            <Menu className="size-5" aria-hidden />
          </Button>
        ) : null}

        <Input
          id="plaza-chat-bar"
          type="text"
          inputMode="text"
          enterKeyHint="send"
          autoComplete="off"
          autoCapitalize="sentences"
          placeholder="광장에 메시지 보내기..."
          value={message}
          onChange={(event) => onMessageChange(event.target.value)}
          onFocus={() => setPreviewOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSend()
          }}
          containerClassName="min-w-0 flex-1 space-y-0"
          className="h-input-sm bg-background/80"
          size="sm"
        />

        <Button
          type="button"
          variant="brand"
          size="icon-sm"
          aria-label="메시지 보내기"
          onClick={onSend}
          className="shrink-0"
        >
          <Send className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  )
}
