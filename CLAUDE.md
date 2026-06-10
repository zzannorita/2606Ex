# CLAUDE.md

## 프로젝트 개요

React + Tailwind CSS + Supabase 기반의 회원가입 및 게시판 웹 애플리케이션.

- **인증**: Supabase Auth (이메일/비밀번호)
- **게시판**: CRUD (목록·작성·조회·수정·삭제), 댓글
- **스타일**: Tailwind CSS v3 · **라우팅**: React Router v6
- **상태관리**: Context API (전역 인증), useState/useReducer (로컬)

## 참고 문서 (docs/)

| 문서 | 경로 | 내용 |
| --- | --- | --- |
| 초기 스펙 | `docs/spec/spec-original.md` | "mycompany" 회사 홈페이지 한 줄 요구사항 초안 |
| 상세 요구사항 | `docs/spec/spec-fixed.md` | spec-original을 확장한 20개 REQ + 데이터 모델/RLS 설계 + 에지케이스 (회원관리 admin/user, 제품소개, 게시판, 문의하기) |
| 디자인 시스템 | `docs/design/design-system.md` | book.visang.com 기반 컬러·타이포·컴포넌트 토큰 레퍼런스 (Tailwind 설정 시 참고) |
| DB 스키마 | `docs/database/database-schema.md` | 실제 적용된 profiles/posts/comments 테이블·RLS·트리거 정리 + 향후 확장(role/products/inquiries) 계획 |

> 신규 기능 작업 전 `spec-fixed.md`의 REQ 번호와 RLS 설계 포인트, `database-schema.md`의 현재 스키마를 먼저 확인한다. UI 스타일은 `design-system.md` 토큰을 Tailwind 클래스/설정에 맞게 변환해 적용한다.

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| 프론트엔드 | React 18, React Router v6 |
| 스타일 | Tailwind CSS v3 |
| 백엔드/DB | Supabase (PostgreSQL, Auth, Storage) |
| 빌드/패키지 | Vite, npm |

## 프로젝트 구조

```
src/
├── components/{auth,board,common,layout}/  # 폼, 게시판 UI, 공용/레이아웃 컴포넌트
├── contexts/        # AuthContext 등 전역 상태
├── hooks/           # useAuth, usePosts, useComments
├── lib/             # supabaseClient.js
├── pages/{auth,board}/  # LoginPage·RegisterPage / BoardListPage·DetailPage·WritePage
├── services/        # Supabase API 호출 (auth, posts, comments)
└── App.jsx          # 라우터 설정
```

## 개발 명령어

```bash
npm install   # 의존성 설치
npm run dev   # 개발 서버 (http://localhost:5173)
npm run build # 프로덕션 빌드
npm run preview
```

## 환경 변수

`.env.local`에 설정하고 절대 커밋하지 않는다. `import.meta.env.VITE_*`로만 참조 (`process.env` 금지).

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-key>
```

## Supabase 설계

### profiles / posts / comments

| 테이블 | 주요 컬럼 |
| --- | --- |
| `profiles` | id (uuid PK/FK→auth.users), nickname, avatar_url, created_at |
| `posts` | id (bigint PK), user_id (FK→profiles), title, content, view_count, created_at, updated_at |
| `comments` | id (bigint PK), post_id (FK→posts), user_id (FK→profiles), content, created_at |

### RLS

- `posts`/`comments`: 누구나 SELECT, INSERT/UPDATE/DELETE는 `auth.uid() = user_id`
- `profiles`: 누구나 SELECT, 본인만 UPDATE

> `spec-fixed.md`에서 확장 예정인 `products`/`inquiries`/`profiles.role`은 별도 RLS 패턴(관리자 전용 RPC 등)이 필요하니 해당 문서의 "권한(RLS) 설계 핵심 포인트"를 먼저 참고한다.

## 라우트 & 사용자 플로우

| 경로 | 페이지 | 권한 | 설명 |
| --- | --- | --- | --- |
| `/`, `/board` | HomePage / BoardListPage | 전체 | 게시글 목록 |
| `/login`, `/register` | LoginPage / RegisterPage | 비로그인 | 로그인/가입 |
| `/board/:id` | BoardDetailPage | 전체 | 상세 + 댓글 |
| `/board/write` | BoardWritePage | 로그인 | 글 작성 |
| `/board/:id/edit` | BoardEditPage | 작성자 | 글 수정 |
| `/mypage` | MyPage | 로그인 | 내 정보 |
| `*` | NotFoundPage | 전체 | 404 |

- **비회원**: 목록/상세 조회 → 글쓰기·댓글 시 로그인 페이지로 이동
- **회원**: 글쓰기/수정/삭제, 댓글 작성/삭제, 마이페이지에서 프로필 관리
- **작성자 권한**: 본인 게시글/댓글만 수정·삭제 가능 — UI와 RLS 양쪽에서 검사

## 인증 흐름

1. `AuthContext`가 `supabase.auth.getSession()` + `onAuthStateChange`로 세션을 전역 관리
2. `<PrivateRoute>`가 비인증 사용자를 `/login`으로 리다이렉트
3. 회원가입 후 Supabase trigger가 `profiles` 레코드를 자동 생성

## 코딩 컨벤션

- 컴포넌트: PascalCase 함수형, `.jsx` / 훅: `use` 접두어, camelCase 파일명
- Supabase 호출은 `services/` 레이어에서만 (컴포넌트 직접 쿼리 금지)
- Tailwind: 유틸리티 클래스 우선, 반복 패턴만 `@apply`
- 에러 처리: `error` 객체 항상 확인 후 사용자 친화적 메시지 표시
- 환경 변수: `VITE_` 접두어 필수, `process.env` 금지

## 주요 패턴

```js
// src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);
```

```jsx
// 보호 라우트 — 인증 안 된 사용자는 /login으로
function PrivateRoute({ children }) {
  const { session } = useAuth();
  return session ? children : <Navigate to="/login" replace />;
}
```

```js
// src/services/posts.js — 페이지네이션 목록 조회
export async function fetchPosts({ page = 1, limit = 10 } = {}) {
  const from = (page - 1) * limit;
  const { data, error, count } = await supabase
    .from('posts')
    .select('*, profiles(nickname)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, from + limit - 1);
  if (error) throw error;
  return { data, count };
}
```

## 금지 사항

- `.env.local` 커밋 금지 / `service_role` 키 클라이언트 코드 포함 금지
- 컴포넌트 내부에서 `supabase` 직접 import 금지 (`services/` 경유)
- 프로덕션 코드에 `console.log` 남기지 않기
