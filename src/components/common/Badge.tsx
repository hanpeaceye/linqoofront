import type { ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'

import { Tag, tagVariants } from '@/components/ui/tag'
import { cn } from '@/utils/cn'

type BadgeProps = VariantProps<typeof tagVariants> & {
  children: ReactNode
  className?: string
  dot?: boolean
}

function Badge({
  children,
  className,
  variant = 'brand',
  size = 'md',
  dot = false,
}: BadgeProps) {
  return (
    <Tag variant={variant} size={size} className={cn(dot && 'gap-1.5 pl-2', className)}>
      {dot ? (
        <span
          aria-hidden
          className="size-1.5 rounded-full bg-current opacity-80"
        />
      ) : null}
      {children}
    </Tag>
  )
}

export { Badge, tagVariants as badgeVariants }
export type { BadgeProps }
