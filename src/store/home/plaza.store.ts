import { create } from 'zustand'

type PlazaStore = {
  selectedPlazaId: string
  setSelectedPlazaId: (plazaId: string) => void
}

export const usePlazaStore = create<PlazaStore>((set) => ({
  selectedPlazaId: 'plaza-gangnam',

  setSelectedPlazaId: (plazaId) => {
    set({ selectedPlazaId: plazaId })
  },
}))
