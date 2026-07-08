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

export const PLAZA_SPEECH_BUBBLE_DURATION_MS = 6000
