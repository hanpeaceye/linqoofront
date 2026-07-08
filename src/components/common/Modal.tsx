import type { ComponentProps } from 'react'

export {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalPortal,
  ModalTitle,
  ModalTrigger,
} from '@/components/ui/modal'

export type ModalContentProps = ComponentProps<
  typeof import('@/components/ui/modal').ModalContent
>
