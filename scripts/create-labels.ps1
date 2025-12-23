# 타로각 MVP - GitHub Issue 라벨 생성 스크립트

Write-Host "🏷️  타로각 MVP - GitHub Issue 라벨 생성" -ForegroundColor Cyan
Write-Host ""

# 타입 라벨
Write-Host "📋 타입 라벨 생성 중..." -ForegroundColor Yellow
gh label create "type: feature" --color "0e8a16" --description "새로운 기능 추가" --force
gh label create "type: bug" --color "d73a4a" --description "버그 수정" --force
gh label create "type: enhancement" --color "a2eeef" --description "기존 기능 개선" --force
gh label create "type: refactor" --color "fbca04" --description "코드 리팩토링" --force
gh label create "type: documentation" --color "0075ca" --description "문서 작업" --force
gh label create "type: test" --color "c5def5" --description "테스트 추가/수정" --force

# 영역 라벨
Write-Host "🎯 영역 라벨 생성 중..." -ForegroundColor Yellow
gh label create "area: frontend" --color "1d76db" --description "프론트엔드 (Next.js, React)" --force
gh label create "area: api" --color "5319e7" --description "API 라우트" --force
gh label create "area: ai" --color "e99695" --description "AI 기능 (Gemini)" --force
gh label create "area: database" --color "006b75" --description "데이터베이스 (Supabase)" --force
gh label create "area: ui/ux" --color "d4c5f9" --description "UI/UX 디자인" --force
gh label create "area: tarot" --color "b60205" --description "타로 카드 관련" --force

# 우선순위 라벨
Write-Host "⚡ 우선순위 라벨 생성 중..." -ForegroundColor Yellow
gh label create "priority: high" --color "d93f0b" --description "높은 우선순위" --force
gh label create "priority: medium" --color "fbca04" --description "중간 우선순위" --force
gh label create "priority: low" --color "0e8a16" --description "낮은 우선순위" --force

# 난이도 라벨
Write-Host "🎚️  난이도 라벨 생성 중..." -ForegroundColor Yellow
gh label create "complexity: easy" --color "7057ff" --description "초보자도 가능한 작업" --force
gh label create "complexity: medium" --color "a371f7" --description "중급 수준의 작업" --force
gh label create "complexity: hard" --color "5319e7" --description "고급 수준의 작업" --force

# 상태 라벨
Write-Host "📊 상태 라벨 생성 중..." -ForegroundColor Yellow
gh label create "status: blocked" --color "b60205" --description "다른 작업에 의존" --force
gh label create "status: in-progress" --color "fbca04" --description "작업 진행 중" --force
gh label create "status: review-needed" --color "d4c5f9" --description "리뷰 필요" --force

# 특별 라벨
Write-Host "⭐ 특별 라벨 생성 중..." -ForegroundColor Yellow
gh label create "good first issue" --color "7057ff" --description "처음 기여하기 좋은 이슈" --force
gh label create "help wanted" --color "008672" --description "도움이 필요한 작업" --force
gh label create "mvp" --color "0e8a16" --description "MVP 범위 내 작업" --force
gh label create "post-mvp" --color "e4e669" --description "MVP 이후 작업" --force

Write-Host ""
Write-Host "✅ 모든 라벨이 생성되었습니다!" -ForegroundColor Green