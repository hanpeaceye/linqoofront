import { AlertCircle, Check, Loader2 } from 'lucide-react'

import { Input } from '@/components/common/Input'
import { NICKNAME_MAX } from '@/constants/auth'
import type { NicknameStatus } from '@/hooks/auth/useNicknameAvailability'
import { cn } from '@/utils/cn'
import { countGraphemes } from '@/utils/nickname'

type NicknameFieldProps = {
  id: string
  value: string
  onChange: (value: string) => void
  /** useNicknameAvailability 결과. 훅은 제출 가능 여부까지 판단해야 해서 화면에서 호출한다. */
  availability: { status: NicknameStatus; message?: string }
  label?: string
  autoFocus?: boolean
}

/** 닉네임 입력 + 중복/형식 상태 + 글자수. 가입과 프로필 수정이 같은 규칙을 보여준다. */
export function NicknameField({
  id,
  value,
  onChange,
  availability,
  label = '닉네임',
  autoFocus = false,
}: NicknameFieldProps) {
  const statusId = `${id}-status`
  const isError = availability.status === 'invalid' || availability.status === 'taken'

  return (
    <div>
      <Input
        id={id}
        label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="2~12자, 한글·영문·숫자·밑줄"
        autoComplete="nickname"
        maxLength={NICKNAME_MAX * 2}
        aria-describedby={statusId}
        autoFocus={autoFocus}
      />
      <div className="mt-2 flex items-start justify-between gap-3">
        <p
          id={statusId}
          aria-live="polite"
          className={cn(
            'flex items-center gap-1.5 text-body-sm',
            availability.status === 'available' && 'text-success',
            isError && 'text-destructive',
            availability.status === 'checking' && 'text-muted-foreground',
          )}
        >
          {availability.status === 'checking' && value.length > 0 ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
              확인 중
            </>
          ) : null}
          {availability.status === 'available' ? (
            <>
              <Check className="size-3.5" aria-hidden />
              {availability.message}
            </>
          ) : null}
          {isError ? (
            <>
              <AlertCircle className="size-3.5" aria-hidden />
              {availability.message}
            </>
          ) : null}
        </p>
        <span className="shrink-0 text-body-sm text-muted-foreground tabular-nums">
          {countGraphemes(value)} / {NICKNAME_MAX}
        </span>
      </div>
    </div>
  )
}
