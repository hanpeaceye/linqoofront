import type { ComponentProps, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Inbox } from 'lucide-react'

import { cn } from '@/utils/cn'

type EmptyStateProps = ComponentProps<'section'> & {
  icon?: LucideIcon
  title: string
  description?: string
  action?: ReactNode
}

function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <section
      className={cn(
        'flex min-h-[40dvh] flex-col items-center justify-center px-page-x py-page-y text-center',
        className,
      )}
      {...props}
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand-muted text-brand">
        <Icon className="size-7" aria-hidden />
      </div>
      <h2 className="text-title-md text-foreground">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-[280px] text-body-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  )
}

export { EmptyState }
