import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

type SectionHeaderProps = {
  title: string
  description?: string
  /** 오른쪽 끝 보조 액션 (더보기 링크 등) */
  action?: ReactNode
  className?: string
}

/** 목록·그룹 위에 붙는 공통 제목 줄. 화면마다 다르게 쓰던 헤더를 하나로 맞춘다. */
export function SectionHeader({ title, description, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-end justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2 className="truncate text-body-md font-semibold text-foreground">{title}</h2>
        {description ? (
          <p className="mt-0.5 truncate text-body-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
