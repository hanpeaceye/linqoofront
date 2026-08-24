import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Keyboard, X } from 'lucide-react'

import {
  KEYBOARD_PRESETS,
  useMockKeyboardStore,
} from '@/store/dev/mock-keyboard.store'
import { cn } from '@/utils/cn'

const ROWS = [
  ['ㅂ', 'ㅈ', 'ㄷ', 'ㄱ', 'ㅅ', 'ㅛ', 'ㅕ', 'ㅑ', 'ㅐ', 'ㅔ'],
  ['ㅁ', 'ㄴ', 'ㅇ', 'ㄹ', 'ㅎ', 'ㅗ', 'ㅓ', 'ㅏ', 'ㅣ'],
  ['⇧', 'ㅋ', 'ㅌ', 'ㅊ', 'ㅍ', 'ㅠ', 'ㅜ', 'ㅡ', '⌫'],
]

/**
 * 개발용 모바일 키보드 시뮬레이터.
 * 데스크톱 브라우저는 네이티브 키보드를 띄울 수 없어서, 같은 높이를 차지하는 가짜 패널로
 * 레이아웃 반응(useKeyboardInset)을 실제와 동일하게 확인한다. 실기기에서는 쓰이지 않는다.
 */
export function MockKeyboard() {
  const { enabled, visible, height, preset, setEnabled, setVisible, setPreset } =
    useMockKeyboardStore()

  // 입력창에 포커스가 가면 진짜 키보드처럼 따라 올라온다.
  useEffect(() => {
    if (!enabled) return

    // 체크박스·라디오·버튼도 <input> 이지만 실기기에서 키보드를 띄우지 않는다.
    const NON_TEXT_INPUT_TYPES = new Set([
      'button',
      'checkbox',
      'color',
      'file',
      'image',
      'radio',
      'range',
      'reset',
      'submit',
    ])

    const isTextField = (target: EventTarget | null) =>
      target instanceof HTMLTextAreaElement ||
      (target instanceof HTMLInputElement && !NON_TEXT_INPUT_TYPES.has(target.type))

    const handleFocusIn = (event: FocusEvent) => {
      if (isTextField(event.target)) setVisible(true)
    }
    const handleFocusOut = (event: FocusEvent) => {
      if (isTextField(event.target)) setVisible(false)
    }

    document.addEventListener('focusin', handleFocusIn)
    document.addEventListener('focusout', handleFocusOut)
    return () => {
      document.removeEventListener('focusin', handleFocusIn)
      document.removeEventListener('focusout', handleFocusOut)
    }
  }, [enabled, setVisible])

  return (
    <>
      <button
        type="button"
        onClick={() => setEnabled(!enabled)}
        aria-pressed={enabled}
        title="모바일 키보드 시뮬레이터"
        className={cn(
          'fixed top-1/3 right-0 z-[95] flex size-9 items-center justify-center rounded-l-lg border border-r-0 border-border/60 shadow-elevation-sm transition-colors',
          enabled ? 'bg-brand text-brand-foreground' : 'bg-surface-overlay/95 text-muted-foreground',
        )}
      >
        <Keyboard className="size-4" aria-hidden />
      </button>

      <AnimatePresence>
        {enabled && visible ? (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 500, damping: 42 }}
            style={{ height }}
            className="fixed inset-x-0 bottom-0 z-[90] flex flex-col border-t border-border bg-[oklch(0.86_0.005_285)] select-none"
            aria-hidden
          >
            <div className="flex items-center justify-between border-b border-black/10 px-3 py-1.5">
              <div className="flex gap-1">
                {KEYBOARD_PRESETS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => setPreset(item.key)}
                    className={cn(
                      'rounded-md px-2 py-0.5 text-caption',
                      preset === item.key
                        ? 'bg-foreground/80 text-background'
                        : 'bg-black/5 text-foreground/60',
                    )}
                  >
                    {item.label} {item.height}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setVisible(false)}
                className="flex items-center gap-1 rounded-md bg-black/5 px-2 py-0.5 text-caption text-foreground/70"
              >
                <X className="size-3" aria-hidden />
                내리기
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-1.5 px-1.5 pb-2">
              {ROWS.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center gap-1.5">
                  {row.map((key) => (
                    <span
                      key={key}
                      className="flex h-9 min-w-8 flex-1 items-center justify-center rounded-md bg-white text-body-sm text-foreground shadow-[0_1px_0_rgba(0,0,0,0.25)]"
                    >
                      {key}
                    </span>
                  ))}
                </div>
              ))}
              <div className="flex justify-center gap-1.5">
                <span className="flex h-9 w-14 items-center justify-center rounded-md bg-black/10 text-caption text-foreground/70">
                  123
                </span>
                <span className="flex h-9 flex-1 items-center justify-center rounded-md bg-white shadow-[0_1px_0_rgba(0,0,0,0.25)]" />
                <span className="flex h-9 w-14 items-center justify-center rounded-md bg-brand text-caption text-brand-foreground">
                  전송
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
