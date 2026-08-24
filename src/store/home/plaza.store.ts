import { create } from 'zustand'

import { DEFAULT_FLOOR_ID } from '@/mocks/plaza-floors.mock'
import type { PlazaFloorId, PlazaPosition } from '@/types/plaza.types'

/** 층을 옮기면 항상 이 자리에서 시작한다 (엘리베이터 앞) */
const ENTRY_POSITION: PlazaPosition = { x: 50, y: 62 }

type PlazaStore = {
  floorId: PlazaFloorId
  selfPosition: PlazaPosition
  /** 기획서 4번 재화 요소 */
  points: number
  setFloor: (floorId: PlazaFloorId) => void
  moveTo: (position: PlazaPosition) => void
  addPoints: (amount: number) => void
}

export const usePlazaStore = create<PlazaStore>((set) => ({
  floorId: DEFAULT_FLOOR_ID,
  selfPosition: ENTRY_POSITION,
  points: 1250,

  setFloor: (floorId) => set({ floorId, selfPosition: ENTRY_POSITION }),
  moveTo: (selfPosition) => set({ selfPosition }),
  addPoints: (amount) => set((state) => ({ points: Math.max(0, state.points + amount) })),
}))
