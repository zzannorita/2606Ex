# 데이터베이스 스키마

> Supabase(PostgreSQL) `public` 스키마의 실제 운영 스키마를 정리한 문서다. 마이그레이션 `create_board_schema` 적용 결과를 기준으로 하며, 향후 확장 계획은 [`docs/spec/spec-fixed.md`](../spec/spec-fixed.md)를 참고한다. 디자인/요구사항 컨텍스트는 [`CLAUDE.md`](../../CLAUDE.md)에 연결되어 있다.

## 개요 (ERD)

```
auth.users (Supabase Auth)
   │ 1:1 (트리거로 자동 생성)
   ▼
profiles ──┬──< posts ──< comments
   (uuid)  │   (bigint)   (bigint)
           └──────────────< comments
```

- `profiles.id`는 `auth.users.id`를 그대로 참조하는 1:1 관계 (PK이자 FK)
- 한 명의 작성자(`profiles`)가 여러 게시글(`posts`)·댓글(`comments`)을 가질 수 있는 1:N 구조
- 게시글(`posts`) 삭제 시 댓글(`comments`)은 `ON DELETE CASCADE`로 함께 삭제됨

## 테이블

### `profiles` — 회원 프로필

| 컬럼 | 타입 | 제약/기본값 | 설명 |
| --- | --- | --- | --- |
| id | uuid | PK, FK → `auth.users.id` (`ON DELETE CASCADE`) | 사용자 ID |
| nickname | text | NOT NULL | 닉네임 |
| avatar_url | text | nullable | 프로필 이미지 URL |
| created_at | timestamptz | NOT NULL, default `now()` | 가입일 |

### `posts` — 게시글

| 컬럼 | 타입 | 제약/기본값 | 설명 |
| --- | --- | --- | --- |
| id | bigint | PK, `GENERATED ALWAYS AS IDENTITY` | 게시글 ID |
| user_id | uuid | NOT NULL, FK → `profiles.id` (`ON DELETE CASCADE`) | 작성자 |
| title | text | NOT NULL | 제목 |
| content | text | NOT NULL | 본문 |
| view_count | int4 | NOT NULL, default `0` | 조회수 |
| created_at | timestamptz | NOT NULL, default `now()` | 작성일 |
| updated_at | timestamptz | NOT NULL, default `now()` | 수정일 |

### `comments` — 댓글

| 컬럼 | 타입 | 제약/기본값 | 설명 |
| --- | --- | --- | --- |
| id | bigint | PK, `GENERATED ALWAYS AS IDENTITY` | 댓글 ID |
| post_id | bigint | NOT NULL, FK → `posts.id` (`ON DELETE CASCADE`) | 게시글 ID |
| user_id | uuid | NOT NULL, FK → `profiles.id` (`ON DELETE CASCADE`) | 작성자 |
| content | text | NOT NULL | 내용 |
| created_at | timestamptz | NOT NULL, default `now()` | 작성일 |

## RLS (Row Level Security) 정책

세 테이블 모두 RLS가 활성화되어 있으며, `auth.uid() = user_id`(또는 `= id`) 패턴으로 본인 소유 행만 변경 가능하도록 강제한다.

| 테이블 | SELECT | INSERT | UPDATE | DELETE |
| --- | --- | --- | --- | --- |
| `profiles` | 누구나 (`true`) | — | 본인만 (`auth.uid() = id`) | — |
| `posts` | 누구나 (`true`) | 본인 글만 (`auth.uid() = user_id`) | 본인 글만 | 본인 글만 |
| `comments` | 누구나 (`true`) | 본인 댓글만 (`auth.uid() = user_id`) | 본인 댓글만 | 본인 댓글만 |

## 트리거 / 함수

| 이름 | 종류 | 동작 |
| --- | --- | --- |
| `handle_new_user()` | `SECURITY DEFINER` 함수 | `auth.users`에 새 행이 생기면 `raw_user_meta_data->>'nickname'`(없으면 이메일 로컬파트)을 닉네임으로 `profiles` 레코드를 생성 |
| `on_auth_user_created` | 트리거 (`AFTER INSERT ON auth.users`) | 회원가입 시 `handle_new_user()`를 실행해 프로필을 자동 생성 |

## 마이그레이션 이력

| 이름 | 내용 |
| --- | --- |
| `create_board_schema` | `profiles`/`posts`/`comments` 테이블 생성, RLS 정책 적용, `handle_new_user` 트리거 추가 |

## 향후 확장 계획 (spec-fixed.md 기준, 미적용)

`docs/spec/spec-fixed.md`의 요구사항(REQ-04~09, REQ-14~17)을 구현하려면 아래 스키마 확장이 필요하다. 적용 전 해당 문서의 "권한(RLS) 설계 핵심 포인트"(특히 `role` 컬럼의 권한 상승 방지 설계)를 먼저 확인할 것.

- **`profiles.role`** — `text, default 'user', check in ('user','admin')` 컬럼 추가. 일반 프로필 UPDATE 정책 대상에서 제외하고, 관리자 전용 `SECURITY DEFINER` RPC로만 변경
- **`products`** — 제품소개용 신규 테이블 (`name`, `description`, `price`, `category`, `image_url`, `created_by`, `created_at`/`updated_at`). RLS: SELECT는 누구나, INSERT/UPDATE/DELETE는 `is_admin()`인 사용자만
- **`inquiries`** — 문의하기용 신규 테이블 (`user_id` nullable, `name`/`email`/`phone`, `title`/`content`, `status`, `answer`, `answered_by`/`answered_at`). RLS: SELECT는 본인 또는 관리자, INSERT는 비회원 포함 누구나, UPDATE(답변)는 관리자만
- **`posts`/`comments` 모더레이션** — 기존 DELETE 정책에 `is_admin()` 조건을 OR로 추가해 관리자가 모든 게시글/댓글을 삭제할 수 있도록 확장
