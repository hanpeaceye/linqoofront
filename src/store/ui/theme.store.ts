import { create } from 'zustand'

export type ThemeMode = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'linkoo.theme.v1'

export const THEME_OPTIONS: Array<{ value: ThemeMode; label: string }> = [
  { value: 'system', label: '시스템' },
  { value: 'light', label: '라이트' },
  { value: 'dark', label: '다크' },
]

const darkQuery = () => globalThis.matchMedia?.('(prefers-color-scheme: dark)') ?? null

function readMode(): ThemeMode {
  try {
    const saved = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (saved === 'system' || saved === 'light' || saved === 'dark') return saved
  } catch {
    // 저장이 막힌 환경(프라이빗 모드 등)에서는 시스템 설정을 따른다.
  }
  return 'system'
}

/** 색 토큰이 .dark 클래스에 걸려 있어서(styles/tokens.css) 루트 클래스만 토글하면 된다. */
function apply(mode: ThemeMode) {
  const root = globalThis.document?.documentElement
  if (!root) return

  const dark = mode === 'dark' || (mode === 'system' && Boolean(darkQuery()?.matches))
  root.classList.toggle('dark', dark)
  // 스크롤바·폼 컨트롤 같은 브라우저 기본 UI 도 같이 맞춘다.
  root.style.colorScheme = dark ? 'dark' : 'light'
}

type ThemeStore = {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}

const initialMode = readMode()

export const useThemeStore = create<ThemeStore>((set) => ({
  mode: initialMode,

  setMode: (mode) => {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, mode)
    } catch {
      // 저장에 실패해도 이번 세션 동안은 적용된다.
    }
    apply(mode)
    set({ mode })
  },
}))

// 첫 페인트에 잘못된 테마가 보이지 않도록 모듈이 로드되는 즉시 반영한다.
apply(initialMode)

// '시스템' 을 고른 동안에는 OS 설정 변경을 그대로 따라간다.
darkQuery()?.addEventListener('change', () => {
  if (useThemeStore.getState().mode === 'system') apply('system')
})
