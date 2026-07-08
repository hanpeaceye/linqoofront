import { forwardRef, type ComponentProps, type ReactNode } from 'react'

import { Input as UiInput, InputSm as UiInputSm } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'

type InputSize = 'md' | 'sm'

type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  label?: string
  hint?: string
  error?: string
  size?: InputSize
  leftElement?: ReactNode
  rightElement?: ReactNode
  containerClassName?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    hint,
    error,
    size = 'md',
    leftElement,
    rightElement,
    className,
    containerClassName,
    ...props
  },
  ref,
) {
  const inputId = id ?? props.name
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
  const InputComponent = size === 'sm' ? UiInputSm : UiInput

  return (
    <div className={cn('space-y-2', containerClassName)}>
      {label ? <Label htmlFor={inputId}>{label}</Label> : null}

      <div className="relative flex items-center">
        {leftElement ? (
          <span className="pointer-events-none absolute left-3 text-muted-foreground">
            {leftElement}
          </span>
        ) : null}

        <InputComponent
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(leftElement && 'pl-10', rightElement && 'pr-10', className)}
          {...props}
        />

        {rightElement ? (
          <span className="absolute right-2 flex items-center text-muted-foreground">
            {rightElement}
          </span>
        ) : null}
      </div>

      {error ? (
        <p id={`${inputId}-error`} className="text-body-sm text-destructive">
          {error}
        </p>
      ) : null}

      {!error && hint ? (
        <p id={`${inputId}-hint`} className="text-body-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
})

export { Input }
export type { InputProps }
