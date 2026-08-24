import { create } from 'zustand'

/** 실제 기기 키보드 높이(세로, 예측 입력줄 포함) 근사값 */
export const KEYBOARD_PRESETS = [
  { key: 'ios', label: 'iOS', height: 336 },
  { key: 'android', label: 'Android', height: 290 },
] as const

export type KeyboardPresetKey = (typeof KEYBOARD_PRESETS)[number]['key']

type MockKeyboardStore = {
  /** 시뮬레이션 사용 여부 */
  enabled: boolean
  /** 지금 올라와 있는지 */
  visible: boolean
  preset: KeyboardPresetKey
  height: number
  setEnabled: (enabled: boolean) => void
  setVisible: (visible: boolean) => void
  setPreset: (preset: KeyboardPresetKey) => void
}

const heightOf = (preset: KeyboardPresetKey) =>
  KEYBOARD_PRESETS.find((item) => item.key === preset)?.height ?? 336

export const useMockKeyboardStore = create<MockKeyboardStore>((set) => ({
  enabled: false,
  visible: false,
  preset: 'ios',
  height: heightOf('ios'),

  setEnabled: (enabled) => set({ enabled, visible: false }),
  setVisible: (visible) => set({ visible }),
  setPreset: (preset) => set({ preset, height: heightOf(preset) }),
}))
