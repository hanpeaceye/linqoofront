import { zodResolver } from '@hookform/resolvers/zod'
import { SendHorizonal } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'

const composerSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, '내용을 입력해 주세요.')
    .max(280, '280자 이내로 작성해 주세요.'),
})

type ComposerFormValues = z.infer<typeof composerSchema>

export function FeedComposer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ComposerFormValues>({
    resolver: zodResolver(composerSchema),
    defaultValues: { content: '' },
  })

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    reset()
  })

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 border-b border-border px-page-x py-page-y"
      noValidate
    >
      <Input
        id="composer-content"
        label="새 게시물"
        placeholder="무슨 일이 일어나고 있나요?"
        error={errors.content?.message}
        {...register('content')}
      />
      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={isSubmitting}>
          <SendHorizonal className="size-4" aria-hidden />
          게시
        </Button>
      </div>
    </form>
  )
}
