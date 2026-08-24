import type { ComponentProps, ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/common/Button'
import { useGoBack } from '@/hooks/useGoBack'
import { cn } from '@/utils/cn'

type HeaderProps = ComponentProps<'header'> & {
  title?: ReactNode
  logo?: ReactNode
  logoHref?: string
  leftSlot?: ReactNode
  rightSlot?: ReactNode
  showBack?: boolean
  onBack?: () => void
  bordered?: boolean
  centered?: boolean
}

function Header({
  title,
  logo,
  logoHref = '/',
  leftSlot,
  rightSlot,
  showBack = false,
  onBack,
  bordered = true,
  centered = false,
  className,
  children,
  ...props
}: HeaderProps) {
  const goBack = useGoBack()

  const handleBack = () => {
    if (onBack) {
      onBack()
      return
    }
    goBack()
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-header items-center gap-2 bg-surface-overlay/95 px-page-x backdrop-blur-md supports-[backdrop-filter]:bg-surface-overlay/80',
        bordered && 'border-b border-border',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {showBack ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="뒤로 가기"
            onClick={handleBack}
          >
            <ArrowLeft className="size-5" aria-hidden />
          </Button>
        ) : null}

        {leftSlot}

        {!centered && (logo || title) ? (
          <div className="min-w-0">
            {logo ? (
              <Link to={logoHref} className="inline-flex items-center">
                {logo}
              </Link>
            ) : (
              <h1 className="truncate text-title-md text-foreground">{title}</h1>
            )}
          </div>
        ) : null}
      </div>

      {centered && (logo || title) ? (
        <div className="pointer-events-none absolute inset-x-0 flex justify-center px-16">
          {logo ? logo : <h1 className="truncate text-title-md text-foreground">{title}</h1>}
        </div>
      ) : null}

      <div className="flex shrink-0 items-center gap-1">{rightSlot}</div>

      {children}
    </header>
  )
}

export { Header }
export type { HeaderProps }
