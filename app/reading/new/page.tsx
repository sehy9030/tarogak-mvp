'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const CATEGORIES = [
  { id: 'love', label: '연애', emoji: '💕' },
  { id: 'career', label: '취업/이직', emoji: '💼' },
  { id: 'relationship', label: '인간관계', emoji: '👥' },
  { id: 'finance', label: '재정', emoji: '💰' },
  { id: 'other', label: '기타', emoji: '🌟' },
]

export default function NewReadingPage() {
  const router = useRouter()
  const [category, setCategory] = useState('')
  const [concern, setConcern] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!category) {
      setError('카테고리를 선택해주세요.')
      return
    }

    if (concern.length < 10) {
      setError('고민을 10자 이상 입력해주세요.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/reading/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ category, concern }),
      })

      if (!response.ok) {
        throw new Error('리딩 생성에 실패했습니다.')
      }

      const data = await response.json()

      // 결과를 sessionStorage에 저장
      sessionStorage.setItem('tarotReading', JSON.stringify(data))

      // 결과 페이지로 이동
      router.push('/reading/result')
    } catch (err) {
      setError('타로 리딩 생성 중 오류가 발생했습니다. 다시 시도해주세요.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 relative overflow-hidden">
      {/* 배경 효과 */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🔮</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-2">
            타로 카드 뽑기
          </h1>
          <p className="text-purple-200/70">
            고민을 입력하면 AI가 타로 카드를 뽑아 해석해드립니다
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl p-8 space-y-6 border border-purple-500/20">
          <div>
            <label className="block text-sm font-medium text-purple-200 mb-3">
              고민 카테고리를 선택하세요
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                    category === cat.id
                      ? 'border-purple-400 bg-purple-500/30 shadow-lg shadow-purple-500/50'
                      : 'border-purple-500/20 bg-black/20 hover:border-purple-400/50'
                  }`}
                >
                  <div className="text-2xl mb-1">{cat.emoji}</div>
                  <div className="text-sm font-medium text-purple-100">{cat.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="concern" className="block text-sm font-medium text-purple-200 mb-2">
              구체적인 고민을 입력하세요 (최소 10자)
            </label>
            <textarea
              id="concern"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-purple-100 placeholder-purple-300/50"
              placeholder="예: 썸남이 나를 좋아하는 건지 모르겠어요. 어떻게 해야 할까요?"
            />
            <div className="text-sm text-purple-300/60 mt-1">
              {concern.length}자 / 최소 10자
            </div>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-400/50 text-red-200 px-4 py-3 rounded-xl backdrop-blur-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-purple-500/50 hover:scale-105 transform"
          >
            {loading ? '✨ 카드를 뽑는 중...' : '✨ 카드 뽑기 ✨'}
          </button>
        </form>
      </div>
    </main>
  )
}