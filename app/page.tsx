import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* 신비한 배경 효과 */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      {/* 빛나는 오브 효과 */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

      <div className="text-center space-y-8 max-w-2xl relative z-10">
        {/* 타이틀 */}
        <div className="space-y-4">
          <div className="text-6xl mb-4">🔮</div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-pulse">
            타로각
          </h1>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
        </div>

        <p className="text-xl text-purple-100/80 leading-relaxed">
          고민 입력하면 AI가 타로 카드 뽑아서<br />
          맞춤 해석해주는 서비스
        </p>

        {/* 가치 제안 카드 */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-purple-500/20">
          <p className="text-purple-200/90 text-lg leading-relaxed">
            <span className="text-purple-400 font-semibold">Before:</span> 타로샵 예약 + 2만원 + 오글거림<br />
            <span className="text-purple-400 font-semibold">After:</span> 60초 + 무료 + 혼자 편하게
          </p>
        </div>

        {/* CTA 버튼 */}
        <Link
          href="/reading/new"
          className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-12 py-5 rounded-full text-xl transition-all shadow-lg hover:shadow-purple-500/50 hover:scale-105 transform"
        >
          ✨ 카드 뽑기 ✨
        </Link>

        <p className="text-sm text-purple-300/60 mt-8">
          이 서비스는 엔터테인먼트 목적이며, 중요한 결정은 신중하게 고려하세요.
        </p>
      </div>
    </main>
  )
}