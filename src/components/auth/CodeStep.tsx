import { useEffect, useRef } from 'react'
import { RotateCw } from 'lucide-react'

import { Button } from '@/components/common/Button'
import { OTP } from '@/constants/auth'
import { formatDuration, useCountdown } from '@/hooks/useCountdown'
import { cn } from '@/utils/cn'

type CodeStepProps = {
  masked: string
  code: string
  onCodeChange: (code: string) => void
  codeExpiresAt: number | null
  resendAvailableAt: number | null
  devCode?: string
  error: string | null
  pending: boolean
  resending: boolean
  onSubmit: (code: string) => void
  onResend: () => void
}

export function CodeStep({
  masked,
  code,
  onCodeChange,
  codeExpiresAt,
  resendAvailableAt,
  devCode,
  error,
  pending,
  resending,
  onSubmit,
  onResend,
}: CodeStepProps) {
  const expiresIn = useCountdown(codeExpiresAt)
  const resendIn = useCountdown(resendAvailableAt)
  const submittedRef = useRef<string | null>(null)
  const expired = codeExpiresAt !== null && expiresIn === 0

  // 6자리를 채우면 별도 버튼 없이 바로 확인한다. 같은 코드로 반복 제출하지는 않는다.
  useEffect(() => {
    if (code.length !== OTP.length || pending || expired) return
    if (submittedRef.current === code) return
    submittedRef.current = code
    onSubmit(code)
  }, [code, expired, onSubmit, pending])

  function handleChange(raw: string) {
    const digits = raw.replace(/[^0-9]/g, '').slice(0, OTP.length)
    if (digits.length < OTP.length) submittedRef.current = null
    onCodeChange(digits)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
      <header className="space-y-2">
        <h1 className="text-title-lg text-foreground">인증번호를 입력해주세요</h1>
        <p className="text-body-md text-muted-foreground">
          <span className="font-medium text-foreground">{masked}</span> 로 {OTP.length}자리 인증번호를
          보냈어요.
        </p>
      </header>

      <div>
        <label htmlFor="signup-code" className="sr-only">
          인증번호 {OTP.length}자리
        </label>
        <div className="relative">
          <input
            id="signup-code"
            value={code}
            onChange={(event) => handleChange(event.target.value)}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={OTP.length}
            disabled={pending}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'signup-code-error' : 'signup-code-timer'}
            autoFocus
            className="absolute inset-0 z-10 size-full opacity-0"
          />
          <div className="flex gap-2" aria-hidden>
            {Array.from({ length: OTP.length }, (_, index) => (
              <span
                key={index}
                className={cn(
                  'flex h-14 flex-1 items-center justify-center rounded-xl border text-title-md font-semibold tabular-nums transition-colors',
                  error
                    ? 'border-destructive/60 bg-destructive/5 text-destructive'
                    : code.length === index
                      ? 'border-brand bg-brand-muted text-foreground'
                      : 'border-border bg-card text-foreground',
                )}
              >
                {code[index] ?? ''}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <p id="signup-code-timer" className="text-body-sm text-muted-foreground tabular-nums">
            {expired ? '인증번호가 만료됐어요' : `남은 시간 ${formatDuration(expiresIn)}`}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onResend}
            disabled={resendIn > 0 || resending}
            loading={resending}
            leftIcon={<RotateCw className="size-3.5" aria-hidden />}
          >
            {resendIn > 0 ? `재발송 ${resendIn}초` : '인증번호 다시 받기'}
          </Button>
        </div>

        {error ? (
          <p id="signup-code-error" role="alert" className="mt-2 text-body-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      {devCode ? (
        <p className="rounded-lg bg-warning-muted px-3 py-2 text-body-sm text-foreground">
          개발 모드 인증번호: <span className="font-semibold tabular-nums">{devCode}</span>
        </p>
      ) : null}

      <div className="sticky bottom-0 mt-auto bg-background pt-4 pb-1">
        <Button
          type="button"
          variant="brand"
          size="lg"
          fullWidth
          disabled={code.length !== OTP.length || expired}
          loading={pending}
          onClick={() => onSubmit(code)}
        >
          인증하기
        </Button>
      </div>
    </div>
  )
}
