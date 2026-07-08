import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utils/cn'

const tagVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap font-medium transition-colors [&>svg]:pointer-events-none [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        brand: 'bg-brand-muted text-brand',
        neutral: 'bg-muted text-muted-foreground',
        success: 'bg-success-muted text-success',
        warning: 'bg-warning-muted text-warning',
        error: 'bg-destructive/10 text-destructive',
        info: 'bg-info-muted text-info',
        outline: 'border border-border bg-background text-foreground',
      },
      size: {
        sm: 'h-5 rounded-full px-2 text-caption [&>svg]:size-3',
        md: 'h-6 rounded-full px-2.5 text-body-sm [&>svg]:size-3.5',
        lg: 'h-7 rounded-full px-3 text-body-md [&>svg]:size-4',
      },
    },
    defaultVariants: {
      variant: 'brand',
      size: 'md',
    },
  },
)

function Tag({
  className,
  variant = 'brand',
  size = 'md',
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof tagVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(tagVariants({ variant, size }), className),
      },
      props,
    ),
    render,
    state: {
      slot: 'tag',
      variant,
      size,
    },
  })
}

export { Tag, tagVariants }
