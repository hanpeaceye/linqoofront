import type { ReactNode } from 'react'

import { Button } from '@/components/common/Button'
import { cn } from '@/utils/cn'

type PlazaActionButtonProps = {
  icon: ReactNode
  label: string
  onClick?: () => void
  className?: string
  variant?: 'brand' | 'secondary' | 'outline'
}

export function PlazaActionButton({
  icon,
  label,
  onClick,
  className,
  variant = 'brand',
}: PlazaActionButtonProps) {
  return (
    <Button
      type="button"
      variant={variant}
      size="icon-lg"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'rounded-full shadow-elevation-brand backdrop-blur-sm',
        className,
      )}
    >
      {icon}
    </Button>
  )
}
