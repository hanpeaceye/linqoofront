import { Link } from 'react-router-dom'

import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { ROUTES } from '@/constants/routes'

export function LoginPage() {
  return (
    <section className="flex min-h-dvh flex-col justify-center gap-6 px-page-x py-page-y">
      <div className="space-y-2 text-center">
        <h1 className="text-display text-foreground">Linkoo</h1>
        <p className="text-body-md text-muted-foreground">계정에 로그인하세요</p>
      </div>

      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <Input
          id="login-email"
          label="이메일"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />
        <Input
          id="login-password"
          label="비밀번호"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
        />
        <Button type="submit" variant="brand" fullWidth render={<Link to={ROUTES.onboarding} />}>
          로그인
        </Button>
      </form>

      <p className="text-center text-body-sm text-muted-foreground">
        계정이 없나요?{' '}
        <Link to={ROUTES.onboarding} className="font-medium text-brand">
          시작하기
        </Link>
      </p>
    </section>
  )
}
