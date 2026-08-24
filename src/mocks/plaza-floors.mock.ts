import type { PlazaFloor, PlazaFloorId, PlazaNpc, PlazaTable } from '@/types/plaza.types'

/** 1차 스펙: 채널 1개, 보드게임센터를 중심으로 층 단위 구분 */
export const mockFloors: PlazaFloor[] = [
  {
    id: 'rooftop',
    name: '옥상',
    shortName: '옥상',
    kind: 'rooftop',
    description: '야경 보며 조용히 대화하는 공간',
    onlineCount: 12,
  },
  {
    id: 'f3',
    name: '보드게임센터 3층',
    shortName: '3층',
    kind: 'indoor',
    description: '토너먼트 존 · 큰 판이 벌어지는 곳',
    onlineCount: 34,
  },
  {
    id: 'f2',
    name: '보드게임센터 2층',
    shortName: '2층',
    kind: 'indoor',
    description: '메인 게임존 · 테이블이 가장 많아요',
    onlineCount: 68,
  },
  {
    id: 'f1',
    name: '보드게임센터 1층',
    shortName: '1층',
    kind: 'indoor',
    description: '로비와 카운터 · 처음 만나는 사람들',
    onlineCount: 51,
  },
  {
    id: 'b1',
    name: '지하',
    shortName: '지하',
    kind: 'basement',
    description: '아케이드 존 · 늦게까지 북적여요',
    onlineCount: 27,
  },
  {
    id: 'outdoor',
    name: '야외',
    shortName: '야외',
    kind: 'outdoor',
    description: '건물 앞마당 · 잠깐 바람 쐬는 곳',
    onlineCount: 19,
  },
]

export const DEFAULT_FLOOR_ID: PlazaFloorId = 'f2'

export const mockTables: PlazaTable[] = [
  {
    id: 'table-f2',
    floorId: 'f2',
    label: '2층 테이블',
    game: '오목',
    capacity: 4,
    status: 'playing',
    occupants: [
      { id: 'user-2', name: '준호' },
      { id: 'user-6', name: '지민' },
    ],
    x: 50, y: 62,
  },
  {
    id: 'table-f1',
    floorId: 'f1',
    label: '1층 테이블',
    game: '틱택토',
    capacity: 2,
    status: 'open',
    occupants: [],
    x: 50, y: 62,
  },
  {
    id: 'table-f3',
    floorId: 'f3',
    label: '3층 테이블',
    game: '루도',
    capacity: 4,
    status: 'playing',
    occupants: [
      { id: 'user-13', name: '채원' },
      { id: 'user-14', name: '준영' },
      { id: 'user-15', name: '소희' },
    ],
    x: 50, y: 62,
  },
  {
    id: 'table-b1',
    floorId: 'b1',
    label: '지하 테이블',
    game: '오목',
    capacity: 4,
    status: 'open',
    occupants: [{ id: 'user-11', name: '나연' }],
    x: 50, y: 62,
  },
  {
    id: 'table-rooftop',
    floorId: 'rooftop',
    label: '옥상 테이블',
    game: '틱택토',
    capacity: 2,
    status: 'open',
    occupants: [],
    x: 50, y: 62,
  },
  {
    id: 'table-outdoor',
    floorId: 'outdoor',
    label: '야외 테이블',
    game: '윷놀이',
    capacity: 4,
    status: 'open',
    occupants: [{ id: 'user-8', name: '도윤' }],
    x: 50, y: 62,
  },
]

export const mockNpcs: PlazaNpc[] = [
  {
    id: 'npc-f1',
    floorId: 'f1',
    name: '루도',
    role: '안내 NPC',
    line: '처음이시죠? 2층에 테이블이 제일 많아요.',
    x: 62, y: 36,
  },
  {
    id: 'npc-f3',
    floorId: 'f3',
    name: '보드마스터',
    role: '토너먼트 진행',
    line: '오늘 토너먼트는 저녁 8시에 시작합니다.',
    x: 60, y: 40,
  },
]

export const getFloorById = (floorId: string) =>
  mockFloors.find((floor) => floor.id === floorId) ??
  mockFloors.find((floor) => floor.id === DEFAULT_FLOOR_ID)!

export const getTablesByFloor = (floorId: string) =>
  mockTables.filter((table) => table.floorId === floorId)

export const getNpcsByFloor = (floorId: string) =>
  mockNpcs.filter((npc) => npc.floorId === floorId)
