import { useEffect, useRef, useState } from 'react'

import { PLAZA_SPEECH_BUBBLE_DURATION_MS } from '@/mocks/plaza-chat.mock'

export function usePlazaSpeechBubbles(durationMs = PLAZA_SPEECH_BUBBLE_DURATION_MS) {
  const [speechBubbles, setSpeechBubbles] = useState<Record<string, string>>({})
  const timersRef = useRef<Record<string, number>>({})

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId))
    }
  }, [])

  const showSpeechBubble = (userId: string, text: string) => {
    setSpeechBubbles((prev) => ({ ...prev, [userId]: text }))

    if (timersRef.current[userId]) {
      window.clearTimeout(timersRef.current[userId])
    }

    timersRef.current[userId] = window.setTimeout(() => {
      setSpeechBubbles((prev) => {
        if (prev[userId] !== text) return prev
        const next = { ...prev }
        delete next[userId]
        return next
      })
      delete timersRef.current[userId]
    }, durationMs)
  }

  return { speechBubbles, showSpeechBubble }
}
