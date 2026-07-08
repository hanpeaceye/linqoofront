import type { ComponentProps, ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'

import {
  Button as UiButton,
  buttonVariants,
} from '@/components/ui/button'
import { Spinner } from '@/components/ui/loading'
import { cn } from '@/utils/cn'

type ButtonProps = ComponentProps<typeof UiButton> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean
    leftIcon?: ReactNode
    rightIcon?: ReactNode
    fullWidth?: boolean
  }

function Button({
  children,
  className,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <UiButton
      className={cn(fullWidth && 'w-full', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Spinner size="sm" className="text-current" /> : leftIcon}
      {children}
      {!loading ? rightIcon : null}
    </UiButton>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
