-- 회원가입 flow 기본 스키마.
-- 개인정보(전화번호/이메일)는 원문 대신 조회용 HMAC 해시 + AES-GCM 암호문으로만 보관한다.

create table if not exists users (
  id            uuid primary key,
  nickname      text not null,
  -- 대소문자/공백을 정규화한 중복 판정용 키
  nickname_key  text not null unique,
  gender        text not null check (gender in ('male', 'female')),
  avatar_preset text,
  status        text not null default 'active' check (status in ('active', 'suspended', 'deleted')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists user_contacts (
  id          uuid primary key,
  user_id     uuid not null references users(id) on delete cascade,
  kind        text not null check (kind in ('phone', 'email')),
  hash        text not null,
  ciphertext  text not null,
  masked      text not null,
  verified_at timestamptz not null default now(),
  created_at  timestamptz not null default now(),
  unique (kind, hash)
);

create index if not exists user_contacts_user_id_idx on user_contacts (user_id);

-- 발송된 인증번호. 코드는 scrypt(salt + 전역 페퍼)로만 저장한다.
create table if not exists verification_codes (
  id                  uuid primary key,
  kind                text not null check (kind in ('phone', 'email')),
  contact_hash        text not null,
  masked              text not null,
  code_hash           text not null,
  salt                text not null,
  purpose             text not null default 'signup',
  attempts            integer not null default 0,
  max_attempts        integer not null default 5,
  consumed_at         timestamptz,
  expires_at          timestamptz not null,
  resend_available_at timestamptz not null,
  request_ip          text,
  created_at          timestamptz not null default now()
);

create index if not exists verification_codes_lookup_idx
  on verification_codes (contact_hash, created_at desc);

-- OTP 통과 증명. 가입/로그인 완료 단계에서 1회만 사용된다.
create table if not exists verification_tokens (
  id                 uuid primary key,
  token_hash         text not null unique,
  kind               text not null check (kind in ('phone', 'email')),
  contact_hash       text not null,
  contact_ciphertext text not null,
  masked             text not null,
  user_id            uuid references users(id) on delete cascade,
  consumed_at        timestamptz,
  expires_at         timestamptz not null,
  created_at         timestamptz not null default now()
);

create table if not exists sessions (
  id           uuid primary key,
  user_id      uuid not null references users(id) on delete cascade,
  token_hash   text not null unique,
  user_agent   text,
  ip           text,
  last_seen_at timestamptz not null default now(),
  expires_at   timestamptz not null,
  revoked_at   timestamptz,
  created_at   timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on sessions (user_id);

-- 약관 동의 이력 (동의 시점·버전·IP 를 남겨야 분쟁 시 증빙이 된다)
create table if not exists terms_agreements (
  id         uuid primary key,
  user_id    uuid not null references users(id) on delete cascade,
  document   text not null,
  version    text not null,
  ip         text,
  agreed_at  timestamptz not null default now()
);

create index if not exists terms_agreements_user_id_idx on terms_agreements (user_id);

-- 고정 윈도우 레이트리밋 카운터
create table if not exists rate_limits (
  bucket     text primary key,
  count      integer not null default 0,
  expires_at timestamptz not null
);

-- 인증 관련 감사 로그
create table if not exists auth_events (
  id           uuid primary key,
  user_id      uuid,
  type         text not null,
  contact_hash text,
  ip           text,
  user_agent   text,
  detail       jsonb not null default '{}'::jsonb,
  created_at   timestamptz not null default now()
);

create index if not exists auth_events_created_at_idx on auth_events (created_at desc);
