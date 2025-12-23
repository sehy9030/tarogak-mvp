# 🔮 타로각 MVP

고민 입력하면 AI가 타로 카드 뽑아서 맞춤 해석해주는 서비스

## 📋 프로젝트 개요

**타로각**은 사용자가 고민을 입력하면 AI가 타로 카드를 뽑아 맞춤 해석을 제공하는 웹 서비스입니다.

### 핵심 가치 제안

```
Before: 타로샵 예약 + 2만원 + 오글거림
After: 60초 + 무료 + 혼자 편하게
```

### MVP 목표
- 런칭 후 30일 내 MAU 5,000명
- PMF 기준: D7 Retention 30%+, 만족도 4.0+

## 🛠 기술 스택

- **Frontend**: Next.js 15 (App Router)
- **Backend + DB + Auth**: Supabase
- **AI**: Gemini API (무료 티어)
- **배포**: Vercel
- **스타일링**: Tailwind CSS

## 📁 프로젝트 구조

```
TAROGAK-MVP/
├── app/                      # Next.js App Router
│   ├── api/                 # API Routes
│   │   └── reading/
│   │       └── generate/    # 타로 리딩 생성 API
│   ├── reading/
│   │   ├── new/            # 고민 입력 페이지
│   │   └── result/         # 결과 표시 페이지
│   ├── layout.tsx
│   ├── page.tsx            # 홈 페이지
│   └── globals.css
├── components/             # 재사용 가능한 컴포넌트
├── lib/
│   ├── supabase/          # Supabase 클라이언트 설정
│   │   ├── client.ts
│   │   └── database.types.ts
│   └── gemini.ts          # Gemini API 클라이언트
├── data/
│   └── tarot-cards.json   # 타로 카드 데이터 (22장)
├── supabase/
│   └── migrations/        # DB 마이그레이션
└── public/
    └── cards/             # 타로 카드 이미지
```

## 🚀 시작하기

### 1. 사전 요구사항

- Node.js 18 이상
- npm 또는 yarn
- Supabase 계정
- Google AI (Gemini) API 키

### 2. 설치

```bash
# 의존성 설치
npm install
```

### 3. 환경 변수 설정

`.env.example` 파일을 `.env.local`로 복사하고 값을 입력합니다:

```bash
cp .env.example .env.local
```

`.env.local` 파일:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Gemini API
GEMINI_API_KEY=your-gemini-api-key
```

### 4. Supabase 설정

1. [Supabase](https://supabase.com)에서 새 프로젝트 생성
2. SQL Editor에서 `supabase/migrations/001_initial_schema.sql` 실행
3. 프로젝트 URL과 anon key를 `.env.local`에 입력

### 5. Gemini API 키 발급

1. [Google AI Studio](https://makersuite.google.com/app/apikey)에서 API 키 발급
2. API 키를 `.env.local`에 입력

### 6. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기

## 📊 데이터베이스 스키마

### tarot_cards
```sql
- id: UUID (PK)
- name: TEXT (영문 카드명)
- name_ko: TEXT (한글 카드명)
- image_url: TEXT
- meaning_upright: TEXT (정방향 의미)
- meaning_reversed: TEXT (역방향 의미)
- keywords: TEXT[] (키워드 배열)
- suit: TEXT (마이너 아르카나의 슈트)
- number: INTEGER
- arcana: TEXT ('major' | 'minor')
- created_at: TIMESTAMPTZ
```

### readings
```sql
- id: UUID (PK)
- user_id: UUID (nullable)
- category: TEXT (고민 카테고리)
- concern: TEXT (구체적 고민)
- card_id: UUID (FK -> tarot_cards)
- orientation: TEXT ('upright' | 'reversed')
- interpretation: TEXT (AI 해석)
- created_at: TIMESTAMPTZ
```

## 🎯 주요 기능

### 1. 타로 카드 뽑기
- 고민 카테고리 선택 (연애/취업/인간관계/재정/기타)
- 구체적 고민 입력 (최소 10자)
- 카드 뽑기 애니메이션

### 2. AI 타로 해석
- Gemini API를 활용한 맞춤 해석 생성
- 고민 내용과 카드 의미 통합
- 긍정적이고 공감적인 톤

### 3. 결과 공유
- Web Share API를 활용한 공유 기능
- 카카오톡/인스타 스토리 공유

## 🔒 보안 및 개인정보

- 익명 사용 가능 (로그인 불필요)
- Row Level Security (RLS) 적용
- API 호출 제한 (Gemini 무료 티어: 분당 15회, 일일 1,500회)

## 📈 성공 지표 (HEART Framework)

| 항목 | 지표 | 목표 | 측정 방법 |
|------|------|------|----------|
| **Happiness** | 리딩 만족도 | 4.0+ | 5점 척도 평가 |
| **Engagement** | 결과 공유율 | 20%+ | 공유 버튼 클릭 / 리딩 완료 |
| **Adoption** | 온보딩 완료율 | 50%+ | 첫 리딩까지 도달 |
| **Retention** | D7 재사용률 | 30%+ | 7일 후 재방문 |
| **Task Success** | 리딩 생성 성공률 | 99%+ | 에러 없이 완료 |

## 🚫 MVP 제외 기능

- ❌ 쓰리카드/켈틱크로스 등 복잡한 스프레드
- ❌ 유료 결제/구독 모델
- ❌ 히스토리 저장/마이페이지
- ❌ 소셜 로그인
- ❌ 커뮤니티/댓글 기능
- ❌ 타로 외 다른 점술

## 📝 라이선스

이 프로젝트는 교육 및 개인 프로젝트 목적으로 제작되었습니다.

## 🤝 기여

버그 리포트 및 기능 제안은 Issues를 통해 남겨주세요.

### Issue 라벨 가이드

프로젝트는 체계적인 라벨 시스템을 사용합니다:
- **타입**: `type: feature`, `type: bug`, `type: enhancement` 등
- **영역**: `area: frontend`, `area: api`, `area: ai` 등
- **우선순위**: `priority: high/medium/low`
- **난이도**: `complexity: easy/medium/hard`

자세한 내용은 [LABELS.md](./LABELS.md)를 참고하세요.

### GitHub 라벨 생성

```bash
# Bash (Linux/Mac)
bash scripts/create-labels.sh

# PowerShell (Windows)
powershell scripts/create-labels.ps1
```

## 📚 참고 문서

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [PRD 문서](./tarogak-prd.md)