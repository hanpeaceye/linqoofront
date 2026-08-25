export const MOCK_DELAY_MS = 300

/** 테스트에서는 목 지연을 건너뛴다 (규칙을 검증하는 것이지 대기 시간을 재는 게 아니다). */
const isTest = Boolean(import.meta.env?.VITEST)

export function mockDelay(ms = MOCK_DELAY_MS) {
  if (isTest) return Promise.resolve()
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}
