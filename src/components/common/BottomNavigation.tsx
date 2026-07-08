import type { ComponentProps, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import {
  BottomNavigationItem as UiBottomNavigationItem,
  BottomNavigation as UiBottomNavigation,
  bottomNavigationItemVariants,
} from '@/components/ui/bottom-navigation'
import { cn } from '@/utils/cn'

export type BottomNavigationLinkItem = {
  key: string
  label: string
  icon: LucideIcon
  href: string
  end?: boolean
  badge?: ReactNode
}

type BottomNavigationProps = Omit<ComponentProps<'nav'>, 'children'> & {
  items: BottomNavigationLinkItem[]
  columns?: number
  renderItem?: (
    item: BottomNavigationLinkItem,
    children: ReactNode,
    isActive: boolean,
  ) => ReactNode
}

function BottomNavigation({
  items,
  columns,
  renderItem,
  className,
  ...props
}: BottomNavigationProps) {
  return (
    <UiBottomNavigation columns={columns ?? items.length} className={className} {...props}>
      {items.map((item) => {
        const Icon = item.icon

        return (
          <UiBottomNavigationItem key={item.key}>
            <NavLink
              to={item.href}
              end={item.end}
              className={({ isActive }) =>
                cn(bottomNavigationItemVariants({ active: isActive }), 'relative w-full')
              }
            >
              {({ isActive }) =>
                renderItem ? (
                  renderItem(
                    item,
                    <>
                      <Icon className="size-5" aria-hidden />
                      <span>{item.label}</span>
                    </>,
                    isActive,
                  )
                ) : (
                  <>
                    <Icon className="size-5" aria-hidden />
                    <span>{item.label}</span>
                    {item.badge ? (
                      <span className="absolute top-2 right-[calc(50%-18px)]">{item.badge}</span>
                    ) : null}
                  </>
                )
              }
            </NavLink>
          </UiBottomNavigationItem>
        )
      })}
    </UiBottomNavigation>
  )
}

export {
  BottomNavigation,
  bottomNavigationItemVariants,
  UiBottomNavigationItem as BottomNavigationItem,
}
export type { BottomNavigationProps }
