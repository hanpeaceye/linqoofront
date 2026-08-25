# Linkoo

모바일 웹 앱(세로뷰 기준). React 19 + Vite + Tailwind v4 + TanStack Query + Zustand.
백엔드는 아직 `src/mocks` 기반이고, `server/`는 부팅·마이그레이션까지만 있는 스켈레톤이다.

## 명령어

```bash
npm run dev          # 프론트 (5173)
npm run dev:server   # API 서버 (4000, PGlite 로컬 DB 자동 생성)
npm run dev:all      # 둘 다
npm test             # vitest
npm run lint         # oxlint
npm run build        # tsc -b && vite build
```

## 구조 규칙

지키지 않으면 개념이 두 벌로 갈라진다. 실제로 한 번씩 갈라졌던 것들이다.

**신원(나)은 세션 하나뿐이다.** 화면에서 "나"가 필요하면 `useCurrentUser()`만 쓴다.
`CURRENT_USER_ID` / `mockCurrentUser`를 컴포넌트에서 직접 임포트하지 않는다. 목 서버가 요청자를
판단해야 할 때만 `mocks/index.ts`의 `currentUserId()`를 쓴다.

**아바타는 `AVATAR_PRESETS`(constants/auth) 하나다.** 키는 3D 클라이언트의 `avatarPreset`과 같다.
URL이 필요하면 `findPreset(key)?.imageUrl`. 사용자에 아바타 이미지 URL을 직접 저장하지 않는다.

**상태는 출처로 나눈다.**
- 서버에서 오는 것(방·메시지·프로필·알림) → TanStack Query. 키는 `constants/query-keys.ts`에 모은다.
- 순수 UI 상태(테마·토스트·광장 좌표·알림 설정) → `store/`의 zustand.
- 화면 로컬 `useState`는 입력값·열림 여부처럼 그 화면을 벗어나지 않는 것만. **서버에 남아야 할
  데이터를 컴포넌트 state에 쌓지 않는다** (전송은 mutation + 낙관적 업데이트).

**`components/ui`와 `components/common`.**
- `ui/` = 서드파티 프리미티브(shadcn·base-ui) 그대로.
- `common/` = 링쿠 제품 규칙이 들어간 컴포넌트.
- **재수출만 하는 파일과 배럴(`index.ts`)은 두지 않는다.** 정의된 파일에서 직접 임포트한다.

**프론트와 서버가 함께 지켜야 할 규칙은 `shared/rules/`에 둔다.** (닉네임·연락처 정규화)
한쪽에만 고치면 화면은 통과시키고 서버는 거절하는 상황이 생긴다. 프론트는 `@shared/*`,
서버는 상대경로(`../../../shared/rules/*.js`)로 같은 파일을 본다.

**데이터 접근은 `services/*.service.ts`를 거친다.** 화면은 훅(`hooks/`)만 보고, 훅이 서비스를 부른다.
서비스 시그니처는 실제 서버 계약과 같게 유지한다(서버가 붙으면 함수 본문만 fetch로 바뀐다).

## 테스트

규칙이 있는 곳은 테스트를 쓴다: `shared/rules/*`(순수 함수), `services/*.service.ts`(목 DB 위에서
그대로 돌아간다). 컴포넌트 렌더 테스트는 아직 없다.

## 코드 스타일

- 색·간격·그림자는 `styles/tokens.css`의 토큰만 쓴다. 임의 색상값 금지.
- 주석은 한국어로, "무엇"이 아니라 **"왜"**를 적는다.
- 경로는 `@/`(src), `@shared/`(shared) 별칭을 쓴다.
