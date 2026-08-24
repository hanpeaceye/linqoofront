import { create } from 'zustand'

type RoomStore = {
  joinedGroupRoomId: string
  setJoinedGroupRoomId: (roomId: string) => void
}

export const useRoomStore = create<RoomStore>((set) => ({
  joinedGroupRoomId: 'room-1',

  setJoinedGroupRoomId: (roomId) => {
    set({ joinedGroupRoomId: roomId })
  },
}))
