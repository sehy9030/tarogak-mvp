import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'
import { generateTarotInterpretation } from '@/lib/gemini'
import tarotCards from '@/data/tarot-cards.json'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { category, concern } = body

    if (!category || !concern) {
      return NextResponse.json(
        { error: '카테고리와 고민을 입력해주세요.' },
        { status: 400 }
      )
    }

    if (concern.length < 10) {
      return NextResponse.json(
        { error: '고민을 10자 이상 입력해주세요.' },
        { status: 400 }
      )
    }

    // 랜덤으로 카드 선택 (메이저 아르카나만 사용)
    const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)]

    // 정방향/역방향 랜덤 결정
    const orientation: 'upright' | 'reversed' = Math.random() > 0.5 ? 'upright' : 'reversed'

    const cardMeaning = orientation === 'upright'
      ? randomCard.meaning_upright
      : randomCard.meaning_reversed

    // Gemini API를 통한 해석 생성
    let interpretation: string

    // API 키가 설정되어 있으면 실제 AI 해석 사용, 없으면 목(mock) 데이터 사용
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your-gemini-api-key') {
      interpretation = await generateTarotInterpretation(
        randomCard.name,
        randomCard.name_ko,
        orientation,
        cardMeaning,
        randomCard.keywords,
        category,
        concern
      )
    } else {
      // 목(mock) 해석 - 데모용
      interpretation = `${randomCard.name_ko} 카드가 당신의 고민에 대한 답을 전해줍니다.

현재 "${concern}"에 대해 고민하고 계시는군요. ${randomCard.name_ko} 카드는 ${cardMeaning.split(',')[0]}을(를) 상징합니다.

이 카드는 지금이 ${orientation === 'upright' ? '긍정적인 변화' : '성찰이 필요한'}의 시기임을 알려주고 있어요. ${randomCard.keywords.slice(0, 2).join('과 ')}의 에너지가 당신 주변에 흐르고 있습니다.

${category === 'love' ? '연애' : category === 'career' ? '취업/이직' : category === 'relationship' ? '인간관계' : category === 'finance' ? '재정' : ''}와 관련된 이 고민은 곧 좋은 방향으로 풀릴 것입니다.

지금은 ${randomCard.keywords[Math.floor(Math.random() * randomCard.keywords.length)]}에 집중하며 차분히 상황을 지켜보는 것이 좋겠어요. 카드가 전하는 메시지를 마음에 새기고, 자신을 믿으며 한 걸음씩 나아가보는 건 어떨까요?

💡 이 해석은 데모 버전입니다. 실제 AI 해석을 받으려면 Gemini API 키를 설정해주세요.`
    }

    // Supabase에 리딩 기록 저장 (선택사항)
    // const { data, error } = await supabase
    //   .from('readings')
    //   .insert({
    //     category,
    //     concern,
    //     card_id: randomCard.id,
    //     orientation,
    //     interpretation,
    //   })

    return NextResponse.json({
      card: {
        name: randomCard.name,
        name_ko: randomCard.name_ko,
        image_url: randomCard.image_url,
        keywords: randomCard.keywords,
      },
      orientation,
      interpretation,
    })
  } catch (error) {
    console.error('Error generating tarot reading:', error)
    return NextResponse.json(
      { error: '타로 리딩 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}