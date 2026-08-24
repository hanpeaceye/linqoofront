import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type MenuListProps = {
  children: ReactNode
  className?: string
  'aria-label'?: string
}

/** 카드 하나에 담기는 메뉴 묶음. 프로필·설정이 같은 마크업을 각자 갖고 있던 것을 합쳤다. */
export function MenuList({ children, className, ...props }: MenuListProps) {
  return (
    <nav
      aria-label={props['aria-label']}
      className={cn('overflow-hidden rounded-xl border border-border/70 bg-card', className)}
    >
      {children}
    </nav>
  )
}

type MenuRowProps = {
  label: string
  icon?: LucideIcon
  /** 오른쪽 보조 텍스트 (현재 설정값 등) */
  value?: ReactNode
  to?: string
  onClick?: () => void
  tone?: 'default' | 'danger'
}

export function MenuRow({ label, icon: Icon, value, to, onClick, tone = 'default' }: MenuRowProps) {
  const content = (
    <>
      {Icon ? (
        <Icon
          className={cn('size-5 shrink-0', tone === 'danger' ? 'text-destructive' : 'text-muted-foreground')}
          aria-hidden
        />
      ) : null}
      <span
        className={cn(
          'min-w-0 flex-1 truncate text-body-md',
          tone === 'danger' ? 'text-destructive' : 'text-foreground',
        )}
      >
        {label}
      </span>
      {value ? <span className="shrink-0 text-body-sm text-muted-foreground">{value}</span> : null}
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
    </>
  )

  const className =
    'flex w-full items-center gap-3 border-b border-border/60 px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/40 active:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:-ring-offset-2'

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  )
}
