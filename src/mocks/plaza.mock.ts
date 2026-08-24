import { getFriendRelationForUser } from '@/mocks/friends.mock'
import { DEFAULT_FLOOR_ID } from '@/mocks/plaza-floors.mock'

export type PlazaFriendStatus = 'friend' | 'pending' | 'stranger'

/**
 * 광장 바닥에 서 있는 사람. 좌표는 0~100 이고 y 가 클수록 카메라에 가깝다.
 * 테이블에 앉은 사람은 여기 없고 테이블 마커에 표시된다.
 */
export type PlazaUser = {
  id: string
  name: string
  x: number
  y: number
  inRoom: boolean
  roomId?: string
  roomTitle?: string
  isSelf?: boolean
  friendStatus: PlazaFriendStatus
  mutualFriendCount?: number
  directChatId?: string
}

type RawPlazaUser = Omit<PlazaUser, 'friendStatus' | 'mutualFriendCount' | 'directChatId'>

const PLAZA_USER_DM_MAP: Record<string, string> = {
  'user-2': 'dm-1',
  'user-3': 'dm-2',
  'user-4': 'dm-3',
}

export function enrichPlazaUser(user: RawPlazaUser): PlazaUser {
  const relation = getFriendRelationForUser(user.id)

  const friendStatus: PlazaFriendStatus =
    relation?.status === 'accepted'
      ? 'friend'
      : relation?.status === 'pending'
        ? 'pending'
        : 'stranger'

  return {
    ...user,
    friendStatus,
    mutualFriendCount: relation?.mutualFriendCount,
    directChatId: friendStatus === 'friend' ? PLAZA_USER_DM_MAP[user.id] : undefined,
  }
}

/** 내 아바타. 위치는 화면에서 바닥을 탭할 때마다 바뀐다. */
export function getSelfPlazaUser(x = 50, y = 62): PlazaUser {
  return {
    id: 'user-1',
    name: '민지',
    x,
    y,
    inRoom: false,
    isSelf: true,
    friendStatus: 'stranger',
  }
}

const usersByFloor: Record<string, RawPlazaUser[]> = {
  b1: [
    { id: 'user-11', name: '나연', x: 66, y: 52, inRoom: false },
    { id: 'user-12', name: '민수', x: 28, y: 70, inRoom: false },
  ],
  f1: [
    { id: 'user-2', name: '준호', x: 30, y: 44, inRoom: false },
    { id: 'user-8', name: '도윤', x: 74, y: 68, inRoom: false },
    { id: 'user-5', name: '하은', x: 52, y: 52, inRoom: false },
  ],
  f2: [
    { id: 'user-3', name: '서연', x: 78, y: 42, inRoom: false },
    { id: 'user-4', name: '태훈', x: 22, y: 56, inRoom: false },
    { id: 'user-7', name: '수빈', x: 60, y: 40, inRoom: false },
    { id: 'user-6', name: '지민', x: 84, y: 66, inRoom: false },
  ],
  f3: [
    { id: 'user-9', name: '예린', x: 26, y: 46, inRoom: false },
    { id: 'user-10', name: '현우', x: 80, y: 50, inRoom: false },
  ],
  rooftop: [{ id: 'user-13', name: '채원', x: 38, y: 48, inRoom: false }],
  outdoor: [
    { id: 'user-14', name: '준영', x: 30, y: 56, inRoom: false },
    { id: 'user-15', name: '소희', x: 72, y: 62, inRoom: false },
  ],
}

export function getPlazaUsersByFloorId(floorId: string): PlazaUser[] {
  const users = usersByFloor[floorId] ?? usersByFloor[DEFAULT_FLOOR_ID] ?? []
  return users.map(enrichPlazaUser)
}
