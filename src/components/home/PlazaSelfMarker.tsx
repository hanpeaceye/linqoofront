import { motion } from 'framer-motion'

import { Avatar } from '@/components/common/Avatar'
import { PlazaSpeechBubble } from '@/components/home/PlazaSpeechBubble'
import { depthScale } from '@/components/home/PlazaStage'
import type { PlazaPosition } from '@/types/plaza.types'

type PlazaSelfMarkerProps = {
  name: string
  position: PlazaPosition
  speechBubble?: string
}

/** 내 아바타. 바닥을 탭하면 그 지점까지 걸어간다. */
export function PlazaSelfMarker({ name, position, speechBubble }: PlazaSelfMarkerProps) {
  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ zIndex: Math.round(position.y * 10) + 5 }}
      // initial={false}: 처음 그릴 때는 애니메이션 없이 제자리에 놓는다(날아오는 현상 방지)
      initial={false}
      animate={{ left: `${position.x}%`, top: `${position.y}%` }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div
        style={{ transform: `scale(${depthScale(position.y)})`, transformOrigin: '50% 100%' }}
        className="flex flex-col items-center gap-1"
      >
        <div className="relative flex items-center justify-center">
          {speechBubble ? <PlazaSpeechBubble text={speechBubble} variant="self" /> : null}
          <span aria-hidden className="absolute size-16 animate-pulse rounded-full bg-brand/15" />
          <Avatar name={name} size="lg" ring="brand" className="relative z-[1] shadow-brand" />
          <span
            aria-hidden
            className="absolute -bottom-1 h-2 w-10 rounded-[50%] bg-brand/35 blur-[2px]"
          />
        </div>
        <span className="rounded-full bg-brand px-2.5 py-0.5 text-caption font-semibold text-brand-foreground shadow-brand">
          {name}
        </span>
      </div>
    </motion.div>
  )
}
