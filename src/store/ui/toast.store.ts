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
  add: (toast: Omit<ToastItem, 'id'>) => string
  dismiss: (id: string) => void
  clear: () => void
}

let toastCount = 0

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],

  add: (toast) => {
    const id = `toast-${++toastCount}`
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }))
    return id
  },

  dismiss: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }))
  },

  clear: () => set({ toasts: [] }),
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
