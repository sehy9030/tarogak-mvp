# 📂 타로각 MVP - 프로젝트 구조

```
TAROGAK-MVP/
│
├── 📄 설정 파일
│   ├── package.json              # 프로젝트 의존성 및 스크립트
│   ├── tsconfig.json             # TypeScript 설정
│   ├── next.config.ts            # Next.js 설정
│   ├── tailwind.config.ts        # Tailwind CSS 설정
│   ├── postcss.config.mjs        # PostCSS 설정
│   ├── eslint.config.mjs         # ESLint 설정
│   ├── .gitignore                # Git 무시 파일
│   └── .env.example              # 환경 변수 템플릿
│
├── 📚 문서
│   ├── README.md                 # 프로젝트 개요 및 시작 가이드
│   ├── SETUP.md                  # 상세 설정 가이드
│   ├── PROJECT_STRUCTURE.md      # 이 파일
│   └── tarogak-prd.md            # Product Requirements Document
│
├── 🎨 app/ (Next.js App Router)
│   ├── layout.tsx                # 루트 레이아웃
│   ├── page.tsx                  # 홈 페이지 (/)
│   ├── globals.css               # 글로벌 스타일
│   │
│   ├── 🔮 reading/               # 타로 리딩 관련 페이지
│   │   ├── new/
│   │   │   └── page.tsx          # 고민 입력 페이지 (/reading/new)
│   │   └── result/
│   │       └── page.tsx          # 결과 표시 페이지 (/reading/result)
│   │
│   └── 🔌 api/                   # API Routes
│       └── reading/
│           └── generate/
│               └── route.ts      # 타로 리딩 생성 API (POST)
│
├── 🧩 components/                # 재사용 가능한 React 컴포넌트
│   └── ui/                       # UI 컴포넌트
│
├── 📚 lib/                       # 라이브러리 및 유틸리티
│   ├── gemini.ts                 # Gemini API 클라이언트
│   └── supabase/
│       ├── client.ts             # Supabase 클라이언트
│       └── database.types.ts     # DB 타입 정의
│
├── 📊 data/                      # 정적 데이터
│   └── tarot-cards.json          # 타로 카드 데이터 (메이저 아르카나 22장)
│
├── 🗄️ supabase/                  # Supabase 관련
│   └── migrations/
│       └── 001_initial_schema.sql # 초기 DB 스키마
│
└── 🖼️ public/                    # 정적 파일
    └── cards/                    # 타로 카드 이미지 (향후 추가)
```

## 주요 디렉토리 설명

### `/app`
Next.js 15 App Router를 사용하는 메인 애플리케이션 코드입니다.
- **파일 기반 라우팅**: 각 폴더가 URL 경로가 됩니다
- **서버/클라이언트 컴포넌트**: 기본적으로 서버 컴포넌트이며, `'use client'` 지시어로 클라이언트 컴포넌트 지정

### `/app/api`
Next.js API Routes입니다. 백엔드 로직을 처리합니다.
- `POST /api/reading/generate`: 타로 리딩 생성

### `/components`
재사용 가능한 React 컴포넌트를 저장합니다.
- MVP에서는 페이지에 직접 구현했지만, 향후 컴포넌트 분리 예정

### `/lib`
외부 서비스 클라이언트 및 유틸리티 함수를 저장합니다.
- `gemini.ts`: Google Gemini AI 연동
- `supabase/`: Supabase 데이터베이스 연동

### `/data`
정적 데이터 파일을 저장합니다.
- `tarot-cards.json`: 타로 카드 메타데이터 (22장)

### `/supabase`
Supabase 관련 파일을 저장합니다.
- `migrations/`: 데이터베이스 마이그레이션 SQL 파일

### `/public`
정적 파일을 저장합니다. 빌드 시 그대로 복사됩니다.
- `cards/`: 타로 카드 이미지 (향후 추가 예정)

## 주요 파일 설명

| 파일 | 설명 |
|------|------|
| `app/page.tsx` | 랜딩 페이지 (홈) |
| `app/reading/new/page.tsx` | 고민 입력 폼 |
| `app/reading/result/page.tsx` | 타로 결과 표시 |
| `app/api/reading/generate/route.ts` | 타로 리딩 생성 API |
| `lib/gemini.ts` | Gemini AI 해석 생성 |
| `lib/supabase/client.ts` | Supabase 클라이언트 |
| `data/tarot-cards.json` | 타로 카드 데이터 |

## 데이터 흐름

```
사용자 입력 (고민)
    ↓
/reading/new (클라이언트)
    ↓
POST /api/reading/generate (서버)
    ↓
Gemini API (AI 해석 생성)
    ↓
결과 반환 → sessionStorage 저장
    ↓
/reading/result (결과 표시)
```

## 향후 추가될 구조

```
components/
├── cards/
│   ├── TarotCard.tsx         # 타로 카드 컴포넌트
│   └── CardFlipAnimation.tsx # 카드 뒤집기 애니메이션
├── forms/
│   └── ConcernForm.tsx       # 고민 입력 폼
└── ui/
    ├── Button.tsx
    ├── Modal.tsx
    └── ShareButton.tsx

app/
├── history/
│   └── page.tsx              # 리딩 히스토리
└── profile/
    └── page.tsx              # 마이페이지

lib/
├── analytics.ts              # 분석 도구 연동
└── share.ts                  # 공유 기능 유틸
```