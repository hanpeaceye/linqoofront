import { useCallback } from 'react'
import { ChevronLeft } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, useNavigate } from 'react-router-dom'

import { AvatarStep } from '@/components/auth/AvatarStep'
import { CodeStep } from '@/components/auth/CodeStep'
import { ContactStep } from '@/components/auth/ContactStep'
import { ProfileStep } from '@/components/auth/ProfileStep'
import { SignupProgress } from '@/components/auth/SignupProgress'
import { Button } from '@/components/common/Button'
import { FullscreenLoading } from '@/components/common/Loading'
import { toast } from '@/components/common/Toast'
import { ROUTES } from '@/constants/routes'
import { useKeyboardInset } from '@/hooks/useKeyboardInset'
import { useSession } from '@/hooks/auth/useSession'
import { SIGNUP_STEPS, useSignupFlow, type SignupStep } from '@/hooks/auth/useSignupFlow'
import type { AuthUser } from '@/types/auth.types'

const STEP_LABEL: Record<SignupStep, string> = {
  contact: '본인 인증',
  code: '인증번호 확인',
  profile: '프로필 설정',
  avatar: '아바타 선택',
}

export function OnboardingPage() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading } = useSession()
  const keyboardInset = useKeyboardInset()

  const handleCompleted = useCallback(
    (user: AuthUser) => {
      toast.success(`${user.nickname}님, 환영합니다!`, '링쿠 광장으로 이동할게요.')
      navigate(ROUTES.home, { replace: true })
    },
    [navigate],
  )

  const flow = useSignupFlow({ onCompleted: handleCompleted })

  if (isLoading) return <FullscreenLoading label="불러오는 중" />
  if (isAuthenticated) return <Navigate to={ROUTES.home} replace />

  return (
    // 키보드가 올라오면 화면을 그만큼 줄여, 하단 CTA 가 키보드에 가리지 않고 바로 위에 붙게 한다.
    <section
      className="flex h-dvh flex-col px-page-x py-page-y"
      style={keyboardInset > 0 ? { height: `calc(100dvh - ${keyboardInset}px)` } : undefined}
    >
      <div className="mb-6 space-y-4">
        <div className="flex h-9 items-center">
          {flow.step === 'contact' ? (
            <span className="text-body-md font-semibold text-brand">링쿠</span>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="이전 단계"
              onClick={flow.goBack}
              className="-ml-2"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </Button>
          )}
        </div>
        <SignupProgress
          current={flow.stepIndex}
          total={SIGNUP_STEPS.length}
          label={STEP_LABEL[flow.step]}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={flow.step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex min-h-0 flex-1 flex-col"
        >
          {flow.step === 'contact' ? (
            <ContactStep
              kind={flow.kind}
              onKindChange={flow.setKind}
              value={flow.contactValue}
              onValueChange={flow.setContactValue}
              agreements={flow.agreements}
              onAgreementsChange={flow.setAgreements}
              error={flow.error}
              pending={flow.isSendingCode}
              onSubmit={flow.requestCode}
            />
          ) : null}

          {flow.step === 'code' ? (
            <CodeStep
              masked={flow.masked}
              code={flow.code}
              onCodeChange={flow.setCode}
              codeExpiresAt={flow.codeExpiresAt}
              resendAvailableAt={flow.resendAvailableAt}
              devCode={flow.devCode}
              error={flow.error}
              pending={flow.isConfirming}
              resending={flow.isSendingCode}
              onSubmit={flow.confirmCode}
              onResend={flow.resendCode}
            />
          ) : null}

          {flow.step === 'profile' ? (
            <ProfileStep
              nickname={flow.nickname}
              onNicknameChange={flow.setNickname}
              gender={flow.gender}
              onGenderChange={flow.setGender}
              error={flow.error}
              onSubmit={flow.submitProfile}
            />
          ) : null}

          {flow.step === 'avatar' && flow.gender ? (
            <AvatarStep
              gender={flow.gender}
              nickname={flow.nickname}
              selected={flow.avatarPreset}
              onSelect={flow.setAvatarPreset}
              error={flow.error}
              pending={flow.isSubmitting}
              onSubmit={flow.completeSignup}
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
