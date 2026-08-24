import { Avatar } from '@/components/common/Avatar'
import { PlazaSpeechBubble } from '@/components/home/PlazaSpeechBubble'
import type { PlazaNpc } from '@/types/plaza.types'

type PlazaNpcMarkerProps = {
  npc: PlazaNpc
  speechBubble?: string
  onSelect: (npc: PlazaNpc) => void
}

/** 안내 NPC. 탭하면 대사를 말풍선으로 띄운다. */
export function PlazaNpcMarker({ npc, speechBubble, onSelect }: PlazaNpcMarkerProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(npc)}
      aria-label={`${npc.name} ${npc.role}`}
      className="flex flex-col items-center gap-1 rounded-xl p-0.5 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span className="relative">
        {speechBubble ? <PlazaSpeechBubble text={speechBubble} variant="other" /> : null}
        <Avatar name={npc.name} size="md" ring="muted" />
      </span>
      <span className="rounded-full bg-warning-muted px-2 py-0.5 text-caption font-medium text-foreground">
        {npc.name} · NPC
      </span>
    </button>
  )
}
