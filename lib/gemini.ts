import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function generateTarotInterpretation(
  cardName: string,
  cardNameKo: string,
  orientation: 'upright' | 'reversed',
  cardMeaning: string,
  keywords: string[],
  category: string,
  concern: string
): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

  const prompt = `당신은 경험 많은 타로 리더입니다. 다음 정보를 바탕으로 고민자에게 타로 해석을 제공해주세요.

**뽑힌 카드:** ${cardNameKo} (${cardName})
**카드 방향:** ${orientation === 'upright' ? '정방향' : '역방향'}
**카드 의미:** ${cardMeaning}
**키워드:** ${keywords.join(', ')}

**고민 카테고리:** ${category}
**구체적 고민:** ${concern}

다음 가이드라인을 따라주세요:
1. 고민자의 상황에 공감하며 시작하세요
2. 카드의 의미를 고민자의 상황과 연결지어 해석하세요
3. 단정적이지 않고 "~해보는 건 어떨까요?" 같은 부드러운 톤을 사용하세요
4. 구체적인 통찰과 관점을 제시하세요
5. 300-500자 분량으로 작성하세요
6. 희망적이고 긍정적인 메시지로 마무리하세요

타로 해석:`

  const result = await model.generateContent(prompt)
  const response = result.response
  const text = response.text()

  return text.trim()
}