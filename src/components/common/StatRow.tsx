import { cn } from '@/utils/cn'

export type StatItem = {
  label: string
  value: number | string
}

type StatRowProps = {
  items: StatItem[]
  className?: string
}

/** 게시물·팔로워·팔로잉처럼 나란히 놓이는 수치. 구분선으로 균등 분할한다. */
export function StatRow({ items, className }: StatRowProps) {
  return (
    <dl
      className={cn(
        'grid divide-x divide-border/60 rounded-xl border border-border/70 bg-card py-3',
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-0.5 px-2">
          <dt className="text-body-sm text-muted-foreground">{item.label}</dt>
          <dd className="text-body-lg font-semibold tabular-nums text-foreground">
            {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
