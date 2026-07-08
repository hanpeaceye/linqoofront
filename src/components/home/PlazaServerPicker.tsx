import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
  BottomSheetTitle,
} from '@/components/common'
import { PlazaServerCard } from '@/components/home/PlazaServerCard'
import { mockPlazaServers } from '@/mocks/plaza-servers.mock'

type PlazaServerPickerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedPlazaId: string
  onSelect: (plazaId: string) => void
}

export function PlazaServerPicker({
  open,
  onOpenChange,
  selectedPlazaId,
  onSelect,
}: PlazaServerPickerProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      <BottomSheetContent className="max-h-[78dvh]">
        <BottomSheetHeader>
          <BottomSheetTitle>광장 선택</BottomSheetTitle>
          <BottomSheetDescription>
            랜드마크마다 다른 서버에 접속해요. 서버마다 유저와 채팅이 달라집니다.
          </BottomSheetDescription>
        </BottomSheetHeader>

        <div className="space-y-3 overflow-y-auto">
          {mockPlazaServers.map((server) => (
            <PlazaServerCard
              key={server.id}
              server={server}
              isSelected={server.id === selectedPlazaId}
              onClick={() => {
                onSelect(server.id)
                onOpenChange(false)
              }}
            />
          ))}
        </div>
      </BottomSheetContent>
    </BottomSheet>
  )
}
