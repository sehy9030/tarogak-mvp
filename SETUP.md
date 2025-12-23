# 🚀 타로각 MVP - 설정 가이드

## 1. Supabase 설정

### 1.1 프로젝트 생성

1. [Supabase](https://supabase.com) 접속 및 로그인
2. "New Project" 클릭
3. 프로젝트 정보 입력:
   - Project Name: `tarogak-mvp`
   - Database Password: 안전한 비밀번호 설정
   - Region: `Northeast Asia (Seoul)` 선택 권장
4. "Create new project" 클릭 (약 2분 소요)

### 1.2 데이터베이스 초기화

1. 왼쪽 메뉴에서 "SQL Editor" 클릭
2. "New query" 클릭
3. `supabase/migrations/001_initial_schema.sql` 파일의 내용을 복사하여 붙여넣기
4. "Run" 버튼 클릭하여 실행

### 1.3 환경 변수 가져오기

1. 왼쪽 메뉴에서 "Settings" > "API" 클릭
2. 다음 정보를 복사:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** 키 → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2. Gemini API 설정

### 2.1 API 키 발급

1. [Google AI Studio](https://makersuite.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Get API key" 또는 "Create API key" 클릭
4. 기존 Google Cloud 프로젝트 선택 또는 새로 생성
5. API 키 복사 → `GEMINI_API_KEY`

### 2.2 무료 티어 제한

```
- 분당 15회 요청
- 일일 1,500회 요청
- MVP 테스트용으로 충분
```

## 3. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일 생성:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Gemini API
GEMINI_API_KEY=your-gemini-api-key
```

## 4. 의존성 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:3000 접속

## 5. Vercel 배포 (선택사항)

### 5.1 GitHub 연동

1. GitHub에 리포지토리 생성
2. 로컬 프로젝트를 GitHub에 push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/tarogak-mvp.git
git push -u origin main
```

### 5.2 Vercel 배포

1. [Vercel](https://vercel.com) 접속 및 로그인
2. "Add New" > "Project" 클릭
3. GitHub 리포지토리 선택
4. Environment Variables 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
5. "Deploy" 클릭

## 6. 타로 카드 이미지 추가 (선택사항)

현재는 이모지로 표시되지만, 실제 타로 카드 이미지를 추가하려면:

1. `public/cards/` 디렉토리에 이미지 추가
2. 파일명 형식: `00-fool.jpg`, `01-magician.jpg` 등
3. 권장 이미지 크기: 300x500px

무료 타로 카드 이미지 출처:
- [Pixabay](https://pixabay.com/images/search/tarot/)
- [Unsplash](https://unsplash.com/s/photos/tarot-cards)

## 7. 문제 해결

### Supabase 연결 오류
```
Error: Failed to connect to Supabase
```
→ `.env.local` 파일의 URL과 키가 정확한지 확인
→ Supabase 프로젝트가 활성화되었는지 확인

### Gemini API 오류
```
Error: API key not valid
```
→ Gemini API 키가 유효한지 확인
→ [AI Studio](https://makersuite.google.com/app/apikey)에서 키 재발급

### 빌드 오류
```
Module not found: Can't resolve '@/lib/supabase/client'
```
→ `npm install` 재실행
→ 타입스크립트 경로 설정 확인 (`tsconfig.json`)

## 8. 다음 단계

MVP 출시 후:
1. 사용자 피드백 수집
2. 분석 도구 연동 (Google Analytics, Mixpanel 등)
3. 마이너 아르카나 카드 추가 (56장)
4. 히스토리 저장 기능
5. 소셜 로그인 추가

---

문제가 발생하면 Issue를 생성해주세요!