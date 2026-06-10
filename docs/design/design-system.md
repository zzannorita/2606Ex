# 디자인 시스템 — 참고 레퍼런스 (book.visang.com)

> 비상교재(book.visang.com)의 HTML/DOM 구조 분석을 통해 추출한 디자인 토큰 레퍼런스다. 색상, 타이포그래피, 간격, 컴포넌트 스타일 등을 우리 프로젝트의 Tailwind 설정/컴포넌트 설계 시 참고 자료로 활용한다.

- **사이트**: 비상교재 (book.visang.com) · (주)비상교육
- **추출일**: 2026-06-08 · **방법**: HTML/DOM 구조 분석 (web_fetch)
- **분석 페이지**: `/main`, `/books/ES`

---

## 색상

### 브랜드 / 시맨틱

| 토큰          | 값        | 설명                  |
| ------------- | --------- | --------------------- |
| brand.primary | `#0064FF` | 메인 블루 (2018 CI)   |
| primaryDark   | `#0050CC` | hover/active          |
| primaryLight  | `#E8F0FF` | 배지·태그 배경        |
| secondary     | `#FF6B00` | 강조 포인트(할인·이벤트) |
| success       | `#00B259` | 성공                  |
| warning       | `#FF9900` | 경고                  |
| error         | `#FF3B30` | 오류                  |
| info          | `#0064FF` | 정보                  |

### Neutral (Gray Scale)

| 토큰  | 값        | 용도            |
| ----- | --------- | --------------- |
| 900   | `#1A1A1A` | 주 텍스트       |
| 800   | `#333333` | 서브 헤딩       |
| 700   | `#4D4D4D` | 본문            |
| 600   | `#666666` | 부가 설명       |
| 500   | `#808080` | 플레이스홀더·비활성 |
| 400   | `#999999` | 아이콘 비활성   |
| 300   | `#CCCCCC` | 보더·구분선     |
| 200   | `#E5E5E5` | 배경 구분       |
| 100   | `#F5F5F5` | 섹션 배경       |
| 50    | `#FAFAFA` | 페이지 배경     |
| white | `#FFFFFF` | —               |
| black | `#000000` | —               |

### 텍스트 / 배경 / 보더

| 영역       | 토큰 → 값                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| text       | primary `#1A1A1A` · secondary `#666666` · disabled `#999999` · inverse `#FFFFFF` · link `#0064FF` · linkHover `#0050CC` |
| background | page `#FFFFFF` · surface `#FAFAFA` · overlay `rgba(0,0,0,0.5)`             |
| border     | default `#E5E5E5` · focus `#0064FF` · error `#FF3B30`                      |

### 과목별 색상 (subject)

| 과목 | 배경      | 텍스트    |
| ---- | --------- | --------- |
| 국어 | `#FFF0E8` | `#FF6B00` |
| 수학 | `#E8F0FF` | `#0064FF` |
| 영어 | `#E8FFF4` | `#00B259` |
| 과학 | `#FFF8E8` | `#FF9900` |
| 사회 | `#F0E8FF` | `#7B00FF` |
| 역사 | `#FFF0F0` | `#CC0000` |

---

## 타이포그래피

- **글꼴**: `'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif` (sans/display 공통), mono `'Courier New', monospace`
- **굵기**: regular 400 · medium 500 · semibold 600 · bold 700 · extrabold 800

### 스케일

| 토큰 | 크기 / 행간    | 토큰 | 크기 / 행간    |
| ---- | -------------- | ---- | -------------- |
| xs   | 11px / 16px    | xl   | 20px / 30px    |
| sm   | 12px / 18px    | 2xl  | 24px / 36px    |
| base | 14px / 22px    | 3xl  | 28px / 40px    |
| md   | 16px / 24px    | 4xl  | 32px / 46px    |
| lg   | 18px / 28px    | 5xl  | 40px / 56px    |

### 헤딩

| 헤딩 | 크기 | 굵기 | 행간 | 자간       |
| ---- | ---- | ---- | ---- | ---------- |
| h1   | 32px | 700  | 46px | -0.5px     |
| h2   | 28px | 700  | 40px | -0.3px     |
| h3   | 24px | 600  | 36px | -0.2px     |
| h4   | 20px | 600  | 30px | —          |
| h5   | 18px | 600  | 28px | —          |
| h6   | 16px | 600  | 24px | —          |

---

## 레이아웃 토큰

- **간격 (4px 그리드)**: 1=4px · 2=8px · 3=12px · 4=16px · 5=20px · 6=24px · 8=32px · 10=40px · 12=48px · 16=64px · 20=80px · 24=96px · 32=128px
- **Border Radius**: sm 4px · base 6px · md 8px · lg 12px · xl 16px · 2xl 20px · full 9999px
- **Shadow**: sm `0 1px 3px rgba(0,0,0,.08)` · base `0 2px 8px rgba(0,0,0,.10)` · md `0 4px 16px rgba(0,0,0,.12)` · lg `0 8px 24px rgba(0,0,0,.14)` · xl `0 16px 40px rgba(0,0,0,.16)` · focus `0 0 0 3px rgba(0,100,255,.20)`
- **Breakpoints**: mobile 375px · tablet 768px · desktop 1024px · wide 1280px · max 1440px
- **Containers**: narrow (max 768px, 패딩 16px) · default (max 1080px, 패딩 24px) · wide (max 1280px, 패딩 40px)
- **Grid**: 12컬럼, gutter 24px (모바일 16px)

---

## 컴포넌트

### Button

| variant   | 배경        | 텍스트    | 보더              | hover       |
| --------- | ----------- | --------- | ----------------- | ----------- |
| primary   | `#0064FF`   | `#FFFFFF` | 없음              | `#0050CC`   |
| secondary | `#FFFFFF`   | `#0064FF` | 1px `#0064FF`     | `#E8F0FF`   |
| ghost     | transparent | `#666666` | 1px `#E5E5E5`     | —           |
| text      | transparent | `#0064FF` | 없음              | —           |

공통 `border-radius: 8px`, font-weight 600(ghost는 400, text는 500). disabled는 배경 `#CCCCCC` / 텍스트 `#999999`.

사이즈: sm(높이 32px·12px) · md(40px·14px) · lg(48px·16px) · xl(56px·18px) — 표기는 `높이·폰트크기`, 패딩은 각각 12/16/24/32px.

### Input / Select

- **input**: 높이 44px, radius 6px, border `#CCCCCC`, 포커스 시 border `#0064FF` + `0 0 0 3px rgba(0,100,255,.20)`, 에러 시 border `#FF3B30`, 비활성 배경 `#F5F5F5`
- **searchBar** (헤더 통합검색): 높이 44px, radius 22px(필박스), border 2px `#0064FF`, 좌측 패딩 20px / 우측 48px
- **select**: input과 동일 톤(높이 44px, radius 6px, border `#CCCCCC`), 우측 화살표 영역 36px

### Card (book — 교재 카드)

- radius 8px, border `#E5E5E5`, 그림자 `0 2px 8px rgba(0,0,0,.08)`, 패딩 16px
- hover 시 그림자 `0 4px 16px rgba(0,0,0,.14)` + `translateY(-2px)`
- 썸네일 비율 3:4(radius 4px) · 브랜드 라벨 11px `#0064FF` 600 · 제목 14px 600 2줄 말줄임 · 메타 12px `#666666`

### Badge / Chip / Tab

- **badge**: subject(11px·600), grade(배경 `#F5F5F5`/텍스트 `#666666`), new(배경 `#FF3B30`·흰글씨·700), hot(배경 `#FF6B00`·흰글씨·700) — 공통 radius 4px, 패딩 2px 6px
- **chip** (필터 선택): 기본 radius 20px, border `#E5E5E5`, 텍스트 `#666666` / 선택 시 배경·보더 `#0064FF`, 흰 텍스트
- **tab** (LNB 초/중/고): 높이 48px, 비활성 `#999999` → 활성 `#1A1A1A`, 활성 인디케이터 2px `#0064FF`, 하단 보더 2px `#E5E5E5`

### Navigation

- **header**: 높이 60px, sticky, 배경 흰색, 하단 보더 `#E5E5E5`
  - GNB: 비상교재 / 학원선생님 / 비상서점 / 비상교과서 / 비상교육 (활성 시 `#0064FF`)
  - util: 로그인 · 회원가입 · 고객센터 (13px `#666666`) / actions: 검색 · 장바구니 · 마이페이지
- **lnb** (교재 섹션): 초등·중학·고등·자료실·리뷰·이벤트, 높이 48px
- **breadcrumb**: 구분자 `>`, 13px, 비활성 `#999999` → 활성 `#1A1A1A`

### Footer

- 배경 `#F5F5F5`, 상단 보더 `#E5E5E5`, 패딩 40px 0
- 링크: 회사소개 · 이용약관(굵게) · 개인정보처리방침(굵게) · 오시는 길 · 앱 소개 (13px `#666666`)
- **패밀리 사이트** 그룹: 출판교육 서비스 / 에듀플랫폼 / 교육기관 / 인쇄시설
- **회사 정보**: (주)비상교육, 대표 양태회, 사업자번호 211-87-07735, 대표전화 1544-0554, 이메일 webmaster@visang.com
- SNS: Instagram, 네이버 카페

### Overlay 계열

| 컴포넌트       | 설명                       | 핵심 스펙                                                              |
| -------------- | -------------------------- | ---------------------------------------------------------------------- |
| modal          | 공용 모달                  | backdrop `rgba(0,0,0,.5)`, 컨테이너 radius 12px, max-width 480px, 패딩 32px |
| floatingBanner | 이벤트·공지 플로팅 배너    | `fixed`, 우하단(bottom 80px / right 20px), radius 8px                  |
| miniMyPage     | 우측 고정 마이 퀵패널      | `fixed` 우측, 너비 240px, 좌측만 radius 12px                            |
| searchModal    | 통합검색 모달              | 추천 검색어 리스트 노출 (예: "신학기, 개념부터 미리 다져놓자!🔥")        |

---

## 페이지 구성

| 페이지     | 경로            | 핵심 섹션 / 기능                                                                 |
| ---------- | --------------- | --------------------------------------------------------------------------------- |
| 홈         | `/main`         | 히어로 배너(swiper), 브랜드 캐러셀, 자료실, 추천 교재, 리뷰, 뉴스, 유용한 사이트   |
| 교재 목록  | `/books/{level}`| 레벨(초/중/고) · 필터 사이드바+그리드 · 필터(과목/브랜드/학년/학기 등) · 정렬(인기·최신) · 비교(최대 3개) |
| 자료실     | `/resources`    | 정답·해설, 정오표, 듣기자료, 기타자료 (초/중/고)                                   |
| 이벤트     | `/events`       | 진행중 이벤트, 출석체크, 비상한Talk, V포인트                                      |
| 마이페이지 | `/mypage`       | 나의 교재·자료, 최근 본 교재, 주문/배송, 리뷰, 문의내역, 이벤트 참여, 포인트, 회원정보 수정 |

---

## 브랜드 카탈로그 (참고)

**주요 브랜드**: 개념+유형(중·고), 한끝(초·중·고), 오투(중·고), 완자(중·고), 완자공부력(초), Reader's Bank(중·고)

**전체 목록**: 개념+유형 · 개념+연산 · 한끝 · 오투 · 완자 · 완자공부력 · 완자 기출PICK · Full수록 · 개념루트 · 유형만렙 · 만렙 · 수학의 신 · 교과서 개념잡기 · 초등/중등 수능독해 · 알찬 기출문제집 · 수학만 기출문제집 · Reader's Bank · 마법같은 블록구문 · TAPA · Grammar In · I See Grammar · 중학영어 듣기모의고사 · 완자 VOCA PICK · 자습서 · 평가문제집 · 내공의힘 · 최고득점수학 · 지금필수 · 단기특강

---

## 에셋 / 기타

- CDN: `https://cdn.visang.com` · 로컬: `https://book.visang.com/assets`
- 경로 패턴: 로고 `/assets/img/common/logo-visang.svg` · 브랜드 이미지 `/assets/img/brand/{slug}.png` · 배너 `https://cdn.visang.com/banner/{YYYYMM}/{id}.{ext}`
- 수상: Times & Statista 2025 세계 최고 에듀테크 기업, 제27회 대한민국디자인대상 대통령 표창
