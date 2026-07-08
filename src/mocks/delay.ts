export const MOCK_DELAY_MS = 300

export function mockDelay(ms = MOCK_DELAY_MS) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}
