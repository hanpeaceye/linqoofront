export type PlazaServerStatus = 'quiet' | 'normal' | 'busy' | 'full'

export type PlazaServer = {
  id: string
  landmark: string
  district: string
  description: string
  onlineCount: number
  activeRoomCount: number
  capacity: number
  status: PlazaServerStatus
  friendsHere?: number
  isRecommended?: boolean
  accent: 'brand' | 'info' | 'success' | 'warning'
}
