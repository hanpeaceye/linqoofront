import type { PlazaServer } from '@/types/plaza.types'

import type { PlazaUser } from '@/mocks/plaza.mock'
import { enrichPlazaUser, getSelfPlazaUser } from '@/mocks/plaza.mock'

export const mockPlazaServers: PlazaServer[] = [
  {
    id: 'plaza-gangnam',
    landmark: '강남역',
    district: '서울 강남구',
    description: 'IT·스타트업 모임이 많은 메인 광장',
    onlineCount: 128,
    activeRoomCount: 2,
    capacity: 200,
    status: 'normal',
    friendsHere: 3,
    isRecommended: true,
    accent: 'brand',
  },
  {
    id: 'plaza-hongdae',
    landmark: '홍대입구',
    district: '서울 마포구',
    description: '문화·취미 채팅이 활발한 광장',
    onlineCount: 214,
    activeRoomCount: 5,
    capacity: 200,
    status: 'busy',
    friendsHere: 1,
    accent: 'info',
  },
  {
    id: 'plaza-seongsu',
    landmark: '성수역',
    district: '서울 성동구',
    description: '디자인·브랜드 크리에이터 광장',
    onlineCount: 76,
    activeRoomCount: 1,
    capacity: 150,
    status: 'quiet',
    friendsHere: 0,
    accent: 'success',
  },
  {
    id: 'plaza-seoulforest',
    landmark: '서울숲',
    district: '서울 성동구',
    description: '여유롭게 대화하는 공원 광장',
    onlineCount: 42,
    activeRoomCount: 0,
    capacity: 120,
    status: 'quiet',
    accent: 'success',
  },
  {
    id: 'plaza-haeundae',
    landmark: '해운대',
    district: '부산 해운대구',
    description: '지역 커뮤니티 중심 광장',
    onlineCount: 189,
    activeRoomCount: 3,
    capacity: 200,
    status: 'busy',
    friendsHere: 2,
    accent: 'warning',
  },
]

const plazaUsersByServer: Record<string, Omit<PlazaUser, 'friendStatus' | 'mutualFriendCount' | 'directChatId'>[]> = {
  'plaza-gangnam': [
    getSelfPlazaUser(),
    {
      id: 'user-2',
      name: '준호',
      x: '74%',
      y: '26%',
      inRoom: true,
      roomId: 'room-1',
      roomTitle: 'Linkoo 개발자 라운지',
    },
    {
      id: 'user-3',
      name: '서연',
      x: '78%',
      y: '50%',
      inRoom: true,
      roomId: 'room-2',
      roomTitle: '모바일 UX 스터디',
    },
    { id: 'user-4', name: '태훈', x: '26%', y: '54%', inRoom: false },
    { id: 'user-5', name: '하은', x: '24%', y: '32%', inRoom: false },
  ],
  'plaza-hongdae': [
    getSelfPlazaUser('46%', '48%'),
    { id: 'user-3', name: '서연', x: '68%', y: '34%', inRoom: false },
    { id: 'user-6', name: '지민', x: '22%', y: '38%', inRoom: true, roomId: 'room-3', roomTitle: 'Friday Live Talk' },
    { id: 'user-7', name: '수빈', x: '72%', y: '62%', inRoom: false },
    { id: 'user-8', name: '도윤', x: '34%', y: '68%', inRoom: false },
  ],
  'plaza-seongsu': [
    getSelfPlazaUser('52%', '44%'),
    { id: 'user-2', name: '준호', x: '30%', y: '36%', inRoom: false },
    { id: 'user-9', name: '예린', x: '70%', y: '42%', inRoom: true, roomId: 'room-2', roomTitle: '모바일 UX 스터디' },
    { id: 'user-10', name: '현우', x: '62%', y: '66%', inRoom: false },
  ],
  'plaza-seoulforest': [
    getSelfPlazaUser('48%', '46%'),
    { id: 'user-11', name: '나연', x: '28%', y: '40%', inRoom: false },
    { id: 'user-12', name: '민수', x: '66%', y: '58%', inRoom: false },
  ],
  'plaza-haeundae': [
    getSelfPlazaUser('50%', '40%'),
    { id: 'user-4', name: '태훈', x: '24%', y: '30%', inRoom: false },
    { id: 'user-13', name: '채원', x: '76%', y: '28%', inRoom: true, roomId: 'room-1', roomTitle: 'Linkoo 개발자 라운지' },
    { id: 'user-14', name: '준영', x: '68%', y: '60%', inRoom: false },
    { id: 'user-15', name: '소희', x: '32%', y: '64%', inRoom: false },
  ],
}

export function getPlazaServerById(serverId: string) {
  return mockPlazaServers.find((server) => server.id === serverId)
}

export function getPlazaUsersByServerId(serverId: string): PlazaUser[] {
  const users = plazaUsersByServer[serverId] ?? plazaUsersByServer['plaza-gangnam']

  return users.map((user) =>
    'isSelf' in user && user.isSelf
      ? { ...user, friendStatus: 'stranger' as const }
      : enrichPlazaUser(user),
  )
}
