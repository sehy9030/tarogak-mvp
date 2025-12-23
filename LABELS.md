# 🏷️ GitHub Issue 라벨 가이드

타로각 MVP 프로젝트의 GitHub Issue 라벨 체계입니다.

## 📋 타입 (Type)

이슈의 작업 유형을 나타냅니다.

| 라벨 | 색상 | 설명 | 예시 |
|------|------|------|------|
| `type: feature` | 🟢 녹색 | 새로운 기능 추가 | 타로 히스토리 기능 추가 |
| `type: bug` | 🔴 빨간색 | 버그 수정 | 카드 뽑기 오류 수정 |
| `type: enhancement` | 🔵 하늘색 | 기존 기능 개선 | 해석 품질 향상 |
| `type: refactor` | 🟡 노란색 | 코드 리팩토링 | API 라우트 구조 개선 |
| `type: documentation` | 🔵 파란색 | 문서 작업 | README 업데이트 |
| `type: test` | 🔵 연한 파란색 | 테스트 추가/수정 | API 테스트 작성 |

## 🎯 영역 (Area)

이슈가 영향을 미치는 프로젝트 영역입니다.

| 라벨 | 설명 | 관련 기술 |
|------|------|-----------|
| `area: frontend` | 프론트엔드 관련 | Next.js, React, Tailwind CSS |
| `area: api` | API 라우트 | Next.js API Routes |
| `area: ai` | AI 기능 | Gemini API |
| `area: database` | 데이터베이스 | Supabase |
| `area: ui/ux` | UI/UX 디자인 | Tailwind CSS, 디자인 시스템 |
| `area: tarot` | 타로 카드 관련 | 타로 데이터, 해석 로직 |

## ⚡ 우선순위 (Priority)

이슈의 긴급도와 중요도입니다.

| 라벨 | 색상 | 설명 | 처리 기한 |
|------|------|------|----------|
| `priority: high` | 🔴 빨간색 | 높은 우선순위 | MVP 출시 전 필수 |
| `priority: medium` | 🟡 노란색 | 중간 우선순위 | MVP 출시 후 1주 이내 |
| `priority: low` | 🟢 녹색 | 낮은 우선순위 | 여유 있을 때 |

## 🎚️ 난이도 (Complexity)

이슈 해결에 필요한 기술 수준과 시간입니다.

| 라벨 | 설명 | 예상 시간 | 필요 역량 |
|------|------|-----------|-----------|
| `complexity: easy` | 초보자도 가능 | 1-2시간 | 기본적인 코딩 지식 |
| `complexity: medium` | 중급 수준 | 3-8시간 | Next.js/React 경험 |
| `complexity: hard` | 고급 수준 | 1-3일 | 아키텍처 설계 능력 |

## 📊 상태 (Status)

이슈의 현재 진행 상태입니다.

| 라벨 | 설명 | 다음 단계 |
|------|------|-----------|
| `status: blocked` | 다른 작업에 의존 | 차단 요소 해결 대기 |
| `status: in-progress` | 작업 진행 중 | PR 생성 예정 |
| `status: review-needed` | 리뷰 필요 | 코드 리뷰 요청 |

## ⭐ 특별 라벨

| 라벨 | 설명 | 사용 시점 |
|------|------|-----------|
| `good first issue` | 처음 기여하기 좋은 이슈 | 신규 기여자를 위한 간단한 작업 |
| `help wanted` | 도움이 필요한 작업 | 전문 지식이나 추가 인력이 필요한 경우 |
| `mvp` | MVP 범위 내 작업 | MVP 출시에 필수적인 기능 |
| `post-mvp` | MVP 이후 작업 | MVP 출시 후 추가할 기능 |

## 🔖 라벨 사용 가이드

### 1. 이슈 생성 시

모든 이슈는 최소한 다음 라벨을 포함해야 합니다:
- **타입** 라벨 1개 (필수)
- **영역** 라벨 1개 이상 (필수)
- **우선순위** 라벨 1개 (선택)
- **난이도** 라벨 1개 (선택)

예시:
```
type: feature, area: frontend, area: ai, priority: high, complexity: medium
```

### 2. 라벨 조합 예시

**기능 추가:**
```
type: feature + area: frontend + priority: high + complexity: medium + mvp
```

**버그 수정:**
```
type: bug + area: api + priority: high + complexity: easy
```

**UI 개선:**
```
type: enhancement + area: ui/ux + priority: medium + complexity: easy
```

**문서 작업:**
```
type: documentation + priority: low + complexity: easy + good first issue
```

## 🚀 라벨 생성 방법

### GitHub CLI 사용

```bash
# Bash (Linux/Mac)
bash scripts/create-labels.sh

# PowerShell (Windows)
powershell scripts/create-labels.ps1
```

### 수동 생성

GitHub 리포지토리 > Issues > Labels에서 수동으로 생성 가능합니다.

## 📝 라벨 관리 원칙

1. **일관성**: 모든 이슈에 동일한 기준으로 라벨 적용
2. **명확성**: 라벨만 보고도 이슈 내용을 파악할 수 있어야 함
3. **단순성**: 너무 많은 라벨보다는 핵심 라벨만 사용
4. **유연성**: 프로젝트 진행에 따라 라벨 체계 조정 가능

## 🔍 라벨로 이슈 필터링

```bash
# MVP 관련 이슈만 보기
https://github.com/your-repo/issues?q=is:issue+label:mvp

# 초보자를 위한 이슈
https://github.com/your-repo/issues?q=is:issue+label:"good+first+issue"

# 프론트엔드 버그
https://github.com/your-repo/issues?q=is:issue+label:"type:+bug"+label:"area:+frontend"

# 높은 우선순위 작업
https://github.com/your-repo/issues?q=is:issue+label:"priority:+high"+is:open
```