import type { ComponentProps } from 'react'
import { Search, X } from 'lucide-react'

import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { cn } from '@/utils/cn'

type SearchBarProps = Omit<ComponentProps<'input'>, 'size'> & {
  value?: string
  onValueChange?: (value: string) => void
  onClear?: () => void
  containerClassName?: string
}

function SearchBar({
  value,
  onValueChange,
  onClear,
  placeholder = '검색',
  className,
  containerClassName,
  ...props
}: SearchBarProps) {
  const hasValue = Boolean(value)

  return (
    <div className={cn('w-full', containerClassName)}>
      <Input
        type="search"
        value={value}
        placeholder={placeholder}
        leftElement={<Search className="size-4" aria-hidden />}
        rightElement={
          hasValue ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="검색어 지우기"
              className="pointer-events-auto -mr-1 size-7"
              onClick={() => {
                onValueChange?.('')
                onClear?.()
              }}
            >
              <X className="size-4" aria-hidden />
            </Button>
          ) : null
        }
        className={cn('rounded-full bg-muted/50', className)}
        onChange={(event) => onValueChange?.(event.target.value)}
        {...props}
      />
    </div>
  )
}

export { SearchBar }
export type { SearchBarProps }
