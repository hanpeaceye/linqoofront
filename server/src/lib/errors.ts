export type ApiErrorCode =
  | 'invalid_request'
  | 'invalid_contact'
  | 'invalid_nickname'
  | 'nickname_taken'
  | 'nickname_reserved'
  | 'code_expired'
  | 'code_mismatch'
  | 'code_attempts_exceeded'
  | 'resend_too_soon'
  | 'verify_token_invalid'
  | 'contact_already_registered'
  | 'rate_limited'
  | 'unauthorized'
  | 'forbidden_origin'
  | 'send_failed'
  | 'internal_error'

const STATUS: Record<ApiErrorCode, number> = {
  invalid_request: 400,
  invalid_contact: 400,
  invalid_nickname: 400,
  nickname_taken: 409,
  nickname_reserved: 400,
  code_expired: 410,
  code_mismatch: 400,
  code_attempts_exceeded: 429,
  resend_too_soon: 429,
  verify_token_invalid: 401,
  contact_already_registered: 409,
  rate_limited: 429,
  unauthorized: 401,
  forbidden_origin: 403,
  send_failed: 502,
  internal_error: 500,
}

/** 클라이언트가 code로 분기하고, message는 그대로 노출해도 되는 한국어 문구다. */
export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly status: number
  readonly detail: Record<string, unknown>

  constructor(code: ApiErrorCode, message: string, detail: Record<string, unknown> = {}) {
    super(message)
    this.code = code
    this.status = STATUS[code]
    this.detail = detail
  }
}

export const errors = {
  invalidRequest: (message = '요청 형식이 올바르지 않습니다.') =>
    new ApiError('invalid_request', message),
  rateLimited: (retryAfterSec: number) =>
    new ApiError('rate_limited', '요청이 너무 잦습니다. 잠시 후 다시 시도해주세요.', {
      retryAfterSec,
    }),
  unauthorized: () => new ApiError('unauthorized', '로그인이 필요합니다.'),
}
