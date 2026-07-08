import type { ComponentProps, ReactNode } from 'react'

import {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from '@/components/ui/modal'
import { cn } from '@/utils/cn'

type BottomSheetProps = ComponentProps<typeof Modal>

type BottomSheetContentProps = Omit<
  ComponentProps<typeof ModalContent>,
  'variant'
> & {
  showHandle?: boolean
}

function BottomSheet(props: BottomSheetProps) {
  return <Modal {...props} />
}

function BottomSheetTrigger(props: ComponentProps<typeof ModalTrigger>) {
  return <ModalTrigger {...props} />
}

function BottomSheetClose(props: ComponentProps<typeof ModalClose>) {
  return <ModalClose {...props} />
}

function BottomSheetContent({
  className,
  children,
  showHandle = true,
  showCloseButton = true,
  ...props
}: BottomSheetContentProps) {
  return (
    <ModalContent
      variant="bottom"
      showCloseButton={showCloseButton}
      className={cn('w-full gap-5', className)}
      {...props}
    >
      {showHandle ? (
        <div
          aria-hidden
          data-slot="bottom-sheet-handle"
          className="mx-auto mb-1 h-1 w-10 shrink-0 rounded-full bg-muted-foreground/30"
        />
      ) : null}
      {children}
    </ModalContent>
  )
}

function BottomSheetHeader({
  className,
  ...props
}: ComponentProps<typeof ModalHeader>) {
  return <ModalHeader className={cn('pr-10', className)} {...props} />
}

function BottomSheetTitle(props: ComponentProps<typeof ModalTitle>) {
  return <ModalTitle {...props} />
}

function BottomSheetDescription(props: ComponentProps<typeof ModalDescription>) {
  return <ModalDescription {...props} />
}

function BottomSheetFooter(props: ComponentProps<typeof ModalFooter>) {
  return <ModalFooter {...props} />
}

type BottomSheetFrameProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactNode
  title?: ReactNode
  description?: ReactNode
  footer?: ReactNode
  children?: ReactNode
}

function BottomSheetFrame({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  children,
}: BottomSheetFrameProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      {trigger ? <BottomSheetTrigger>{trigger}</BottomSheetTrigger> : null}
      <BottomSheetContent>
        {title || description ? (
          <BottomSheetHeader>
            {title ? <BottomSheetTitle>{title}</BottomSheetTitle> : null}
            {description ? (
              <BottomSheetDescription>{description}</BottomSheetDescription>
            ) : null}
          </BottomSheetHeader>
        ) : null}
        {children}
        {footer ? <BottomSheetFooter>{footer}</BottomSheetFooter> : null}
      </BottomSheetContent>
    </BottomSheet>
  )
}

export {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetFrame,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
}
export type {
  BottomSheetContentProps,
  BottomSheetFrameProps,
  BottomSheetProps,
}
