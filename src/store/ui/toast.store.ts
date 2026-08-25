import { create } from 'zustand'

export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info'

export type ToastItem = {
  id: string
  title: string
  description?: string
  variant?: ToastVariant
  duration?: number
}

type ToastStore = {
  toasts: ToastItem[]
  /**
   * 화면 하단을 이미 차지한 UI(광장 채팅바 등)의 높이(px).
   * 값이 있으면 스낵바가 그 위로 비켜 뜬다. null 이면 하단 내비 기준 기본값을 쓴다.
   */
  bottomOffset: number | null
  add: (toast: Omit<ToastItem, 'id'>) => string
  dismiss: (id: string) => void
  clear: () => void
  setBottomOffset: (offset: number | null) => void
}

// 동시에 보이는 개수를 제한한다. 넘치면 가장 오래된 것부터 밀어낸다.
const MAX_VISIBLE = 3

let toastCount = 0

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  bottomOffset: null,

  add: (toast) => {
    const id = `toast-${++toastCount}`
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }].slice(-MAX_VISIBLE),
    }))
    return id
  },

  dismiss: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }))
  },

  clear: () => set({ toasts: [] }),

  setBottomOffset: (offset) => set({ bottomOffset: offset }),
}))

export function toast(input: Omit<ToastItem, 'id'>) {
  return useToastStore.getState().add(input)
}

toast.success = (title: string, description?: string) =>
  toast({ title, description, variant: 'success' })

toast.error = (title: string, description?: string) =>
  toast({ title, description, variant: 'error' })

toast.warning = (title: string, description?: string) =>
  toast({ title, description, variant: 'warning' })

toast.info = (title: string, description?: string) =>
  toast({ title, description, variant: 'info' })
