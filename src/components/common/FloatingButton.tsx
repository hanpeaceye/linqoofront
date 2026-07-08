import type { ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

import { Button, type ButtonProps } from '@/components/common/Button'
import { cn } from '@/utils/cn'

const floatingButtonVariants = cva(
  'fixed z-50 shadow-elevation-brand transition-transform active:scale-95',
  {
    variants: {
      position: {
        'bottom-right': 'right-4 bottom-[calc(var(--nav-height)+1rem)]',
        'bottom-center': 'right-1/2 bottom-[calc(var(--nav-height)+1rem)] translate-x-1/2',
        'bottom-left': 'bottom-[calc(var(--nav-height)+1rem)] left-4',
        'center-right': 'top-1/2 right-4 -translate-y-1/2',
      },
      offset: {
        nav: '',
        none: '!bottom-4',
      },
    },
    defaultVariants: {
      position: 'bottom-right',
      offset: 'nav',
    },
  },
)

type FloatingButtonProps = ButtonProps &
  VariantProps<typeof floatingButtonVariants> & {
    icon?: ReactNode
    label: string
    extended?: boolean
  }

function FloatingButton({
  icon,
  label,
  extended = false,
  position,
  offset,
  className,
  size = 'icon-lg',
  variant = 'brand',
  ...props
}: FloatingButtonProps) {
  return (
    <Button
      variant={variant}
      size={extended ? 'lg' : size}
      aria-label={label}
      className={cn(
        floatingButtonVariants({ position, offset }),
        extended && 'h-button-lg w-auto gap-2 rounded-full px-5',
        !extended && 'rounded-full',
        className,
      )}
      {...props}
    >
      {icon}
      {extended ? <span>{label}</span> : null}
    </Button>
  )
}

export { FloatingButton, floatingButtonVariants }
export type { FloatingButtonProps }
