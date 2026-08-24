import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Avatar } from '@/components/common/Avatar'
import { Button } from '@/components/common/Button'
import { findPreset } from '@/constants/auth'
import { useSession } from '@/hooks/auth/useSession'
import { cn } from '@/utils/cn'

const MAX_LENGTH = 280

const composerSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, '내용을 입력해 주세요.')
    .max(MAX_LENGTH, `${MAX_LENGTH}자 이내로 작성해 주세요.`),
})

type ComposerFormValues = z.infer<typeof composerSchema>

export function FeedComposer() {
  const { user } = useSession()
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ComposerFormValues>({
    resolver: zodResolver(composerSchema),
    defaultValues: { content: '' },
  })

  const content = watch('content')
  const length = content?.length ?? 0
  const isOver = length > MAX_LENGTH

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    reset()
  })

  return (
    <form onSubmit={onSubmit} className="border-b border-border px-page-x py-4" noValidate>
      <div className="flex gap-3">
        <Avatar
          name={user?.nickname ?? '나'}
          src={findPreset(user?.avatarPreset)?.imageUrl}
          size="md"
        />

        <div className="min-w-0 flex-1 space-y-2">
          <label htmlFor="composer-content" className="sr-only">
            새 게시물
          </label>
          <textarea
            id="composer-content"
            rows={2}
            placeholder="무슨 일이 일어나고 있나요?"
            aria-invalid={Boolean(errors.content)}
            className="w-full resize-none bg-transparent text-body-md text-foreground outline-none placeholder:text-muted-foreground"
            {...register('content')}
          />

          {errors.content ? (
            <p role="alert" className="text-body-sm text-destructive">
              {errors.content.message}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3">
            <span
              className={cn(
                'text-caption tabular-nums',
                isOver ? 'text-destructive' : 'text-muted-foreground',
              )}
            >
              {length}/{MAX_LENGTH}
            </span>
            <Button
              type="submit"
              variant="brand"
              size="sm"
              loading={isSubmitting}
              disabled={length === 0 || isOver}
            >
              게시
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}
