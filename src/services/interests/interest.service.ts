import { mockDelay } from '@/mocks/delay'
import { getInterestById, mockInterests } from '@/mocks/index'
import type { Interest } from '@/types/interest.types'

export async function fetchInterests(): Promise<Interest[]> {
  await mockDelay()
  return mockInterests
}

export async function fetchInterestById(
  interestId: string,
): Promise<Interest | undefined> {
  await mockDelay(200)
  return getInterestById(interestId)
}

export async function fetchInterestsByIds(interestIds: string[]): Promise<Interest[]> {
  await mockDelay(200)
  return interestIds
    .map((id) => getInterestById(id))
    .filter((interest): interest is Interest => interest !== undefined)
}
