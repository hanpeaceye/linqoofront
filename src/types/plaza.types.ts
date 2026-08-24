/**
 * 기획: 한 채널에 맵 1개, 층 단위로 공간을 구분한다.
 * 1차 스펙 — 보드게임센터 1~3층 / 옥상 / 지하 / 야외
 */
export type PlazaFloorId = 'b1' | 'f1' | 'f2' | 'f3' | 'rooftop' | 'outdoor'

export type PlazaFloorKind = 'basement' | 'indoor' | 'rooftop' | 'outdoor'

export type PlazaFloor = {
  id: PlazaFloorId
  /** 보드게임센터 2층 */
  name: string
  /** 층 이동 목록에서 쓰는 짧은 이름 */
  shortName: string
  kind: PlazaFloorKind
  description: string
  onlineCount: number
}

/** 무대 좌표. 0~100 (%) 이며 y 가 클수록 카메라에 가깝다. */
export type PlazaPosition = {
  x: number
  y: number
}

export type PlazaTableStatus = 'open' | 'playing' | 'full'

export type PlazaTableOccupant = {
  id: string
  name: string
}

/** 테이블 = 그룹방 진입점. 앉아 있는 사람의 아바타가 그대로 보인다. */
export type PlazaTable = PlazaPosition & {
  id: string
  floorId: PlazaFloorId
  label: string
  game: string
  capacity: number
  occupants: PlazaTableOccupant[]
  status: PlazaTableStatus
}

export type PlazaNpc = PlazaPosition & {
  id: string
  floorId: PlazaFloorId
  name: string
  role: string
  line?: string
}
