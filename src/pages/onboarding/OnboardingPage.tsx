import { Link } from 'react-router-dom'

import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { useQuery } from '@tanstack/react-query'

import { Input } from '@/components/common/Input'
import { ROUTES } from '@/constants/routes'
import { queryKeys } from '@/constants/query-keys'
import { fetchInterests } from '@/services/interests/interest.service'

const STEPS = ['관심사 선택', '프로필 설정', '친구 찾기'] as const

export function OnboardingPage() {
  const { data: interests } = useQuery({
    queryKey: queryKeys.interests,
    queryFn: fetchInterests,
  })

  return (
    <section className="flex min-h-dvh flex-col px-page-x py-page-y">
      <div className="mb-8 space-y-2">
        <p className="text-overline text-brand">온보딩</p>
        <h1 className="text-title-lg text-foreground">Linkoo에 오신 것을 환영해요</h1>
        <p className="text-body-md text-muted-foreground">
          몇 가지 정보만 입력하면 바로 시작할 수 있어요.
        </p>
      </div>

      <ol className="mb-8 space-y-3">
        {STEPS.map((step, index) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-xl border border-border/70 bg-card px-4 py-3"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-brand-muted text-body-sm font-semibold text-brand">
              {index + 1}
            </span>
            <span className="text-body-md text-foreground">{step}</span>
          </li>
        ))}
      </ol>

      {interests?.length ? (
        <div className="mb-6 flex flex-wrap gap-2">
          {interests.map((interest) => (
            <Badge key={interest.id} variant="neutral" size="md">
              {interest.emoji} {interest.name}
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="mt-auto space-y-4">
        <Input id="onboarding-nickname" label="닉네임" placeholder="linkoo_user" />
        <Button variant="brand" fullWidth render={<Link to={ROUTES.home} />}>
          시작하기
        </Button>
      </div>
    </section>
  )
}
