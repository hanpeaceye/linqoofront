import { ChevronUp, MessageSquare, Send } from 'lucide-react'
import { useRef, useState } from 'react'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { useKeyboardInset } from '@/hooks/home/useKeyboardInset'
import type { PlazaChatMessage } from '@/mocks/plaza-chat.mock'
import { cn } from '@/utils/cn'

type PlazaChatMessageListProps = {
  messages: PlazaChatMessage[]
  className?: string
  maxHeightClassName?: string
}

export function PlazaChatMessageList({
  messages,
  className,
  maxHeightClassName = 'max-h-52',
}: PlazaChatMessageListProps) {
  return (
    <ul className={cn('space-y-3 overflow-y-auto', maxHeightClassName, className)}>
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

type PlazaChatComposerProps = {
  value: string
  onValueChange: (value: string) => void
  onSend: () => void
  inputId?: string
  placeholder?: string
  className?: string
}

export function PlazaChatComposer({
  value,
  onValueChange,
  onSend,
  inputId = 'plaza-chat-input',
  placeholder = '광장에 메시지 보내기...',
  className,
}: PlazaChatComposerProps) {
  return (
    <div className={cn('flex gap-2', className)}>
      <Input
        id={inputId}
        type="text"
        inputMode="text"
        enterKeyHint="send"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onSend()
        }}
        containerClassName="min-w-0 flex-1 space-y-0"
        className="h-input-sm"
      />
      <Button
        type="button"
        variant="brand"
        size="icon"
        aria-label="메시지 보내기"
        onClick={onSend}
      >
        <Send className="size-4" aria-hidden />
      </Button>
    </div>
  )
}

type PlazaChatPanelProps = {
  messages: PlazaChatMessage[]
  message: string
  onMessageChange: (value: string) => void
  onSend: () => void
}

export function PlazaChatPanel({
  messages,
  message,
  onMessageChange,
  onSend,
}: PlazaChatPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <PlazaChatMessageList messages={messages} />
      <PlazaChatComposer
        value={message}
        onValueChange={onMessageChange}
        onSend={onSend}
        inputId="plaza-chat-sheet"
      />
    </div>
  )
}

type PlazaChatBarProps = {
  messages: PlazaChatMessage[]
  message: string
  onMessageChange: (value: string) => void
  onSend: () => void
  onExpandChat: () => void
}

export function PlazaChatBar({
  messages,
  message,
  onMessageChange,
  onSend,
  onExpandChat,
}: PlazaChatBarProps) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const keyboardInset = useKeyboardInset()
  const recentMessages = messages.slice(-3)
  const isKeyboardOpen = keyboardInset > 0

  return (
    <div
      className={cn(
        'shrink-0 border-t border-border/70 bg-surface-overlay/95 backdrop-blur-md',
        isKeyboardOpen && 'shadow-elevation-lg',
      )}
      style={isKeyboardOpen ? { marginBottom: keyboardInset } : undefined}
    >
      {previewOpen && recentMessages.length > 0 ? (
        <div className="border-b border-border/50 px-4 pt-3 pb-2">
          <PlazaChatMessageList
            messages={recentMessages}
            maxHeightClassName="max-h-28"
          />
        </div>
      ) : null}

      <div className="flex items-center gap-2 px-3 py-2">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="광장 채팅 전체 보기"
          onClick={onExpandChat}
          className="shrink-0 text-muted-foreground"
        >
          <MessageSquare className="size-5" aria-hidden />
        </Button>

        <Input
          ref={inputRef}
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

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={previewOpen ? '최근 채팅 접기' : '최근 채팅 펼치기'}
          aria-expanded={previewOpen}
          onClick={() => setPreviewOpen((prev) => !prev)}
          className="shrink-0 text-muted-foreground"
        >
          <ChevronUp
            className={cn('size-5 transition-transform', previewOpen && 'rotate-180')}
            aria-hidden
          />
        </Button>
      </div>
    </div>
  )
}
