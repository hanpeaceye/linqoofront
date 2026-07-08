import type { ComponentProps, CSSProperties, ReactNode } from 'react'
import { cva } from 'class-variance-authority'

import { cn } from '@/utils/cn'

const bottomNavigationVariants = cva(
  'fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[390px] border-t border-border bg-surface-overlay backdrop-blur-md supports-[backdrop-filter]:bg-surface-overlay',
)

const bottomNavigationItemVariants = cva(
  'flex h-full w-full flex-col items-center justify-center gap-1 text-body-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  {
    variants: {
      active: {
        true: 'text-brand',
        false: 'text-muted-foreground hover:text-foreground',
      },
    },
    defaultVariants: {
      active: false,
    },
  },
)

function BottomNavigation({
  className,
  children,
  columns = 4,
  ...props
}: ComponentProps<'nav'> & { columns?: number }) {
  return (
    <nav
      aria-label="주요 메뉴"
      style={{ '--nav-columns': columns } as CSSProperties}
      className={cn(bottomNavigationVariants(), className)}
      {...props}
    >
      <ul className="grid h-nav grid-cols-[repeat(var(--nav-columns,4),minmax(0,1fr))]">
        {children}
      </ul>
    </nav>
  )
}

function BottomNavigationItem({
  className,
  children,
  ...props
}: ComponentProps<'li'> & { children: ReactNode }) {
  return (
    <li className={cn('min-w-0', className)} {...props}>
      {children}
    </li>
  )
}

export {
  BottomNavigation,
  BottomNavigationItem,
  bottomNavigationItemVariants,
  bottomNavigationVariants,
}
