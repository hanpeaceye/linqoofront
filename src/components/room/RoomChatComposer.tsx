import { Send } from 'lucide-react'

import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { useKeyboardInset } from '@/hooks/useKeyboardInset'
import { cn } from '@/utils/cn'

type RoomChatComposerProps = {
  value: string
  onValueChange: (value: string) => void
  onSend: () => void
  placeholder?: string
  className?: string
}

export function RoomChatComposer({
  value,
  onValueChange,
  onSend,
  placeholder = '메시지 보내기...',
  className,
}: RoomChatComposerProps) {
  const keyboardInset = useKeyboardInset()
  const isKeyboardOpen = keyboardInset > 0

  return (
    <div
      className={cn(
        'shrink-0 border-t border-border/70 bg-surface-overlay/95 px-3 py-2 backdrop-blur-md',
        isKeyboardOpen && 'shadow-elevation-lg',
        className,
      )}
      style={isKeyboardOpen ? { marginBottom: keyboardInset } : undefined}
    >
      <div className="flex items-center gap-2">
        <Input
          id="room-chat-input"
          type="text"
          inputMode="text"
          enterKeyHint="send"
          autoComplete="off"
          autoCapitalize="sentences"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSend()
          }}
          containerClassName="min-w-0 flex-1 space-y-0"
          className="h-input-sm rounded-full bg-background/80 px-4"
          size="sm"
        />
        <Button
          type="button"
          variant="brand"
          size="icon-sm"
          aria-label="메시지 보내기"
          onClick={onSend}
          disabled={!value.trim()}
          className="shrink-0 rounded-full"
        >
          <Send className="size-4" aria-hidden />
        </Button>
      </div>
    </div>
  )
}
