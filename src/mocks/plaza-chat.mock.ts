export type PlazaChatMessage = {
  id: string
  userId: string
  name: string
  message: string
  time: string
}

export const mockPlazaChatMessages: PlazaChatMessage[] = [
  {
    id: '1',
    userId: 'user-2',
    name: '준호',
    message: '광장 분위기 좋네요 👋',
    time: '방금',
  },
  {
    id: '2',
    userId: 'user-3',
    name: '서연',
    message: '오늘 채팅방 만들 분 있나요?',
    time: '1분 전',
  },
  {
    id: '3',
    userId: 'user-4',
    name: '태훈',
    message: 'Linkoo 광장 UI 예시 확인 중!',
    time: '2분 전',
  },
]

const plazaChatByServer: Record<string, PlazaChatMessage[]> = {
  'plaza-gangnam': mockPlazaChatMessages,
  'plaza-hongdae': [
    {
      id: 'h1',
      userId: 'user-6',
      name: '지민',
      message: '홍대 광장 분위기 미쳤다 🔥',
      time: '방금',
    },
    {
      id: 'h2',
      userId: 'user-7',
      name: '수빈',
      message: '버스킹 보러 갈 사람?',
      time: '2분 전',
    },
  ],
  'plaza-seongsu': [
    {
      id: 's1',
      userId: 'user-9',
      name: '예린',
      message: '성수 팝업 같이 가요',
      time: '3분 전',
    },
  ],
  'plaza-seoulforest': [
    {
      id: 'f1',
      userId: 'user-11',
      name: '나연',
      message: '서울숲 산책 중이에요 🌿',
      time: '5분 전',
    },
  ],
  'plaza-haeundae': [
    {
      id: 'b1',
      userId: 'user-13',
      name: '채원',
      message: '해운대 바다 보이는 광장 좋다',
      time: '방금',
    },
    {
      id: 'b2',
      userId: 'user-14',
      name: '준영',
      message: '부산 맛집 추천해주세요!',
      time: '4분 전',
    },
  ],
}

export function getPlazaChatMessagesByServerId(serverId: string) {
  return plazaChatByServer[serverId] ?? mockPlazaChatMessages
}

export const PLAZA_SPEECH_BUBBLE_DURATION_MS = 6000
