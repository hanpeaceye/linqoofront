import { create } from 'zustand'

export type NotificationSettings = {
  /** 끄면 나머지 알림도 함께 꺼진다 (기기 알림 자체를 막는 스위치) */
  push: boolean
  plazaChat: boolean
  friendRequest: boolean
}

export type NotificationKey = keyof NotificationSettings

const STORAGE_KEY = 'linkoo.notifications.v1'

const DEFAULTS: NotificationSettings = {
  push: true,
  plazaChat: true,
  friendRequest: true,
}

function read(): NotificationSettings {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return DEFAULTS
    const parsed = JSON.parse(raw) as Partial<NotificationSettings>
    return {
      push: parsed.push ?? DEFAULTS.push,
      plazaChat: parsed.plazaChat ?? DEFAULTS.plazaChat,
      friendRequest: parsed.friendRequest ?? DEFAULTS.friendRequest,
    }
  } catch {
    return DEFAULTS
  }
}

function persist(settings: NotificationSettings) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // 저장이 막힌 환경에서는 이번 세션 동안만 유지된다.
  }
}

type NotificationSettingsStore = {
  settings: NotificationSettings
  set: (key: NotificationKey, value: boolean) => void
}

/** 서버가 붙기 전까지 기기별 설정으로 둔다. 계약이 생기면 이 파일만 API 호출로 바꾼다. */
export const useNotificationSettingsStore = create<NotificationSettingsStore>((set) => ({
  settings: read(),

  set: (key, value) =>
    set((state) => {
      const next = { ...state.settings, [key]: value }
      persist(next)
      return { settings: next }
    }),
}))
