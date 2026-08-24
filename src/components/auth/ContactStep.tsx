import { Mail, Smartphone } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { CheckboxField } from '@/components/auth/CheckboxField'
import { SegmentedControl } from '@/components/auth/SegmentedControl'
import { useIsIdle } from '@/hooks/useIsIdle'
import type { ContactKind, TermsAgreement } from '@/types/auth.types'
import { CONTACT_ERROR, formatPhoneInput, normalizeContact } from '@/utils/contact'

type ContactStepProps = {
  kind: ContactKind
  onKindChange: (kind: ContactKind) => void
  value: string
  onValueChange: (value: string) => void
  agreements: TermsAgreement
  onAgreementsChange: (agreements: TermsAgreement) => void
  error: string | null
  pending: boolean
  onSubmit: () => void
}

export function ContactStep({
  kind,
  onKindChange,
  value,
  onValueChange,
  agreements,
  onAgreementsChange,
  error,
  pending,
  onSubmit,
}: ContactStepProps) {
  const [blurred, setBlurred] = useState(false)
  const normalized = normalizeContact(kind, value)
  const allAgreed = agreements.service && agreements.privacy
  const canSubmit = Boolean(normalized) && allAgreed && !pending
  // 타이핑을 멈췄거나(2초) 입력란을 벗어났을 때만 형식 오류를 보여준다.
  const idle = useIsIdle(value, 2000)
  const formatError =
    value.length > 0 && !normalized && (idle || blurred) ? CONTACT_ERROR[kind] : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (canSubmit) onSubmit()
  }

  function handleChange(next: string) {
    // 다시 입력을 시작하면 오류 문구를 즉시 감춘다.
    setBlurred(false)
    onValueChange(kind === 'phone' ? formatPhoneInput(next) : next)
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
      <header className="space-y-2">
        <h1 className="text-title-lg text-foreground">시작하려면 인증이 필요해요</h1>
        <p className="text-body-md text-muted-foreground">
          이메일로 인증번호를 보내드릴게요.
        </p>
      </header>

      <SegmentedControl
        aria-label="인증 수단"
        value={kind}
        onChange={onKindChange}
        options={[
          { value: 'email', label: '이메일', icon: <Mail className="size-4" aria-hidden /> },
          {
            value: 'phone',
            label: '휴대폰',
            icon: <Smartphone className="size-4" aria-hidden />,
            disabled: true,
            badge: '준비중',
            hint: '휴대폰 인증은 준비중이에요. 지금은 이메일로 진행해주세요.',
          },
        ]}
      />

      {kind === 'phone' ? (
        <Input
          id="signup-phone"
          key="phone"
          label="휴대폰 번호"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="010-1234-5678"
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          onBlur={() => setBlurred(true)}
          error={formatError}
          autoFocus
        />
      ) : (
        <Input
          id="signup-email"
          key="email"
          label="이메일"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          onBlur={() => setBlurred(true)}
          error={formatError}
          autoFocus
        />
      )}

      <div className="rounded-xl border border-border/70 bg-card px-4 py-2">
        <CheckboxField
          id="terms-all"
          checked={allAgreed}
          onCheckedChange={(checked) =>
            onAgreementsChange({ service: checked, privacy: checked })
          }
          className="border-b border-border/60 py-3 font-medium"
        >
          약관 전체 동의
        </CheckboxField>
        <div className="py-1">
          <CheckboxField
            id="terms-service"
            required
            checked={agreements.service}
            onCheckedChange={(checked) => onAgreementsChange({ ...agreements, service: checked })}
          >
            서비스 이용약관
          </CheckboxField>
          <CheckboxField
            id="terms-privacy"
            required
            checked={agreements.privacy}
            onCheckedChange={(checked) => onAgreementsChange({ ...agreements, privacy: checked })}
          >
            개인정보 수집·이용 동의
          </CheckboxField>
        </div>

        <p className="border-t border-border/60 py-3 text-caption">
          가입하면 서비스 이용약관과 개인정보 처리방침에 동의하게 됩니다.
        </p>
      </div>

      {error ? (
        <p role="alert" className="text-body-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="sticky bottom-0 mt-auto bg-background pt-4 pb-1">
        <Button type="submit" variant="brand" size="lg" fullWidth disabled={!canSubmit} loading={pending}>
          인증번호 받기
        </Button>
      </div>
    </form>
  )
}
