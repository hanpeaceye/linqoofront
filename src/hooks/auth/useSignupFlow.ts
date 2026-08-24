import { useCallback, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/constants/query-keys'
import {
  AuthError,
  confirmVerification,
  loginWithVerifyToken,
  signup,
  startVerification,
} from '@/services/auth/auth.service'
import type { AuthUser, ContactKind, Gender, TermsAgreement } from '@/types/auth.types'

export type SignupStep = 'contact' | 'code' | 'profile' | 'avatar'

export const SIGNUP_STEPS: SignupStep[] = ['contact', 'code', 'profile', 'avatar']

type FlowState = {
  step: SignupStep
  kind: ContactKind
  contactValue: string
  agreements: TermsAgreement
  masked: string
  devCode?: string
  codeExpiresAt: number | null
  resendAvailableAt: number | null
  code: string
  verifyToken: string | null
  nickname: string
  gender: Gender | null
  avatarPreset: string | null
}

const initialState: FlowState = {
  step: 'contact',
  kind: 'email',
  contactValue: '',
  agreements: { service: false, privacy: false },
  masked: '',
  codeExpiresAt: null,
  resendAvailableAt: null,
  code: '',
  verifyToken: null,
  nickname: '',
  gender: null,
  avatarPreset: null,
}

const messageOf = (error: unknown) =>
  error instanceof AuthError ? error.message : '잠시 후 다시 시도해주세요.'

/**
 * 최초 진입 회원가입 flow.
 * 연락처 인증 → (기존 회원이면 바로 로그인) → 닉네임·성별 → 아바타(선택) → 완료.
 */
export function useSignupFlow({ onCompleted }: { onCompleted: (user: AuthUser) => void }) {
  const queryClient = useQueryClient()
  const [state, setState] = useState<FlowState>(initialState)
  const [error, setError] = useState<string | null>(null)

  const patch = useCallback((next: Partial<FlowState>) => {
    setState((prev) => ({ ...prev, ...next }))
  }, [])

  const complete = useCallback(
    (user: AuthUser) => {
      queryClient.setQueryData(queryKeys.session, user)
      onCompleted(user)
    },
    [onCompleted, queryClient],
  )

  const startMutation = useMutation({
    mutationFn: () => startVerification({ kind: state.kind, value: state.contactValue }),
    onMutate: () => setError(null),
    onSuccess: (result) => {
      patch({
        step: 'code',
        code: '',
        masked: result.masked,
        devCode: result.devCode,
        codeExpiresAt: Date.now() + result.expiresInSec * 1000,
        resendAvailableAt: Date.now() + result.resendAfterSec * 1000,
      })
    },
    onError: (cause) => setError(messageOf(cause)),
  })

  const loginMutation = useMutation({
    mutationFn: (verifyToken: string) => loginWithVerifyToken(verifyToken),
    onSuccess: complete,
    onError: (cause) => setError(messageOf(cause)),
  })

  const confirmMutation = useMutation({
    mutationFn: (code: string) =>
      confirmVerification({ kind: state.kind, value: state.contactValue, code }),
    onMutate: () => setError(null),
    onSuccess: (result) => {
      patch({ verifyToken: result.verifyToken })
      if (result.registered) {
        // 이미 가입된 연락처: 닉네임·성별을 다시 묻지 않고 바로 입장시킨다.
        loginMutation.mutate(result.verifyToken)
        return
      }
      patch({ step: 'profile' })
    },
    onError: (cause) => setError(messageOf(cause)),
  })

  const signupMutation = useMutation({
    mutationFn: (avatarPreset: string | null) => {
      if (!state.verifyToken || !state.gender) {
        throw new AuthError('verify_token_invalid', '처음부터 다시 진행해주세요.')
      }
      return signup({
        verifyToken: state.verifyToken,
        nickname: state.nickname,
        gender: state.gender,
        avatarPreset,
        agreements: state.agreements,
      })
    },
    onMutate: () => setError(null),
    onSuccess: complete,
    onError: (cause) => setError(messageOf(cause)),
  })

  const goBack = useCallback(() => {
    setError(null)
    setState((prev) => {
      if (prev.step === 'code') {
        return { ...prev, step: 'contact', code: '', codeExpiresAt: null, resendAvailableAt: null }
      }
      if (prev.step === 'profile') {
        // 인증을 다시 받아야 하므로 토큰을 버린다.
        return { ...prev, step: 'contact', code: '', verifyToken: null }
      }
      if (prev.step === 'avatar') return { ...prev, step: 'profile' }
      return prev
    })
  }, [])

  const submitProfile = useCallback(() => {
    setError(null)
    patch({ step: 'avatar' })
  }, [patch])

  const reset = useCallback(() => {
    setState(initialState)
    setError(null)
  }, [])

  return {
    ...state,
    error,
    setError,
    stepIndex: SIGNUP_STEPS.indexOf(state.step),
    setKind: (kind: ContactKind) => patch({ kind, contactValue: '' }),
    setContactValue: (contactValue: string) => patch({ contactValue }),
    setAgreements: (agreements: TermsAgreement) => patch({ agreements }),
    setCode: (code: string) => patch({ code }),
    setNickname: (nickname: string) => patch({ nickname }),
    setGender: (gender: Gender) =>
      patch({ gender, avatarPreset: gender === state.gender ? state.avatarPreset : null }),
    setAvatarPreset: (avatarPreset: string | null) => patch({ avatarPreset }),

    requestCode: () => startMutation.mutate(),
    resendCode: () => startMutation.mutate(),
    // mutate 는 참조가 고정돼 있어 CodeStep 의 자동 제출 effect 가 불필요하게 재실행되지 않는다.
    confirmCode: confirmMutation.mutate,
    submitProfile,
    completeSignup: (avatarPreset: string | null) => signupMutation.mutate(avatarPreset),
    goBack,
    reset,

    isSendingCode: startMutation.isPending,
    isConfirming: confirmMutation.isPending || loginMutation.isPending,
    isSubmitting: signupMutation.isPending,
  }
}

export type SignupFlow = ReturnType<typeof useSignupFlow>
