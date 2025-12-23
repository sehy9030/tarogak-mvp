'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface TarotReading {
  card: {
    name: string
    name_ko: string
    image_url: string
    keywords: string[]
  }
  orientation: 'upright' | 'reversed'
  interpretation: string
}

export default function ResultPage() {
  const router = useRouter()
  const [reading, setReading] = useState<TarotReading | null>(null)
  const [showCard, setShowCard] = useState(false)

  useEffect(() => {
    const savedReading = sessionStorage.getItem('tarotReading')

    if (!savedReading) {
      router.push('/reading/new')
      return
    }

    setReading(JSON.parse(savedReading))

    // 카드 뽑기 애니메이션 효과
    setTimeout(() => {
      setShowCard(true)
    }, 500)
  }, [router])

  if (!reading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-purple-200">✨ 로딩 중...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 relative overflow-hidden">
      {/* 배경 효과 */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4 animate-bounce">🔮</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-2">
            타로 리딩 결과
          </h1>
          <p className="text-purple-200/70">
            당신을 위한 카드가 선택되었습니다
          </p>
        </div>

        <div className="space-y-6">
          {/* 카드 */}
          <div
            className={`bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl p-8 text-center transition-all duration-700 border border-purple-500/20 ${
              showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="mb-6">
              <div className="w-48 h-72 mx-auto bg-gradient-to-br from-purple-600/50 to-pink-600/50 backdrop-blur-sm rounded-2xl flex items-center justify-center text-7xl shadow-2xl shadow-purple-500/50 border border-purple-400/30">
                🎴
              </div>
            </div>

            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
              {reading.card.name_ko}
            </h2>
            <p className="text-purple-300/80 mb-4 text-lg">{reading.card.name}</p>

            <div className="inline-block bg-purple-500/30 backdrop-blur-sm px-6 py-2 rounded-full border border-purple-400/50">
              <span className="text-sm font-medium text-purple-100">
                {reading.orientation === 'upright' ? '✨ 정방향' : '🌙 역방향'}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {reading.card.keywords.map((keyword, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-black/30 backdrop-blur-sm text-purple-200 text-sm rounded-full border border-purple-500/30"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* 해석 */}
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-purple-500/20">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">
              💫 카드가 전하는 메시지
            </h3>
            <p className="text-purple-100/90 leading-relaxed whitespace-pre-wrap text-lg">
              {reading.interpretation}
            </p>
          </div>

          {/* 액션 버튼 */}
          <div className="flex gap-4">
            <Link
              href="/reading/new"
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-full text-center transition-all shadow-lg hover:shadow-purple-500/50 hover:scale-105 transform"
            >
              🔄 다시 뽑기
            </Link>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: '타로각 - 타로 리딩 결과',
                    text: `${reading.card.name_ko}: ${reading.interpretation.substring(0, 100)}...`,
                    url: window.location.href,
                  })
                } else {
                  alert('공유 기능은 모바일에서만 지원됩니다.')
                }
              }}
              className="flex-1 bg-black/40 backdrop-blur-xl hover:bg-black/60 text-purple-200 font-bold py-4 rounded-full border-2 border-purple-500/50 hover:border-purple-400 transition-all hover:scale-105 transform"
            >
              📤 공유하기
            </button>
          </div>

          <div className="text-center">
            <Link href="/" className="text-purple-300 hover:text-purple-200 transition-colors">
              🏠 홈으로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}