-- 타로 카드 테이블
CREATE TABLE IF NOT EXISTS tarot_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_ko TEXT NOT NULL,
  image_url TEXT NOT NULL,
  meaning_upright TEXT NOT NULL,
  meaning_reversed TEXT NOT NULL,
  keywords TEXT[] NOT NULL,
  suit TEXT,
  number INTEGER,
  arcana TEXT NOT NULL CHECK (arcana IN ('major', 'minor')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 리딩 기록 테이블
CREATE TABLE IF NOT EXISTS readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  category TEXT NOT NULL,
  concern TEXT NOT NULL,
  card_id UUID NOT NULL REFERENCES tarot_cards(id),
  orientation TEXT NOT NULL CHECK (orientation IN ('upright', 'reversed')),
  interpretation TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_readings_created_at ON readings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_readings_user_id ON readings(user_id);
CREATE INDEX IF NOT EXISTS idx_tarot_cards_arcana ON tarot_cards(arcana);

-- RLS (Row Level Security) 설정
ALTER TABLE tarot_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE readings ENABLE ROW LEVEL SECURITY;

-- 타로 카드는 모두가 읽기 가능
CREATE POLICY "Tarot cards are viewable by everyone"
  ON tarot_cards FOR SELECT
  TO public
  USING (true);

-- 리딩은 모두가 생성 가능 (익명)
CREATE POLICY "Readings are insertable by everyone"
  ON readings FOR INSERT
  TO public
  WITH CHECK (true);

-- 리딩은 모두가 읽기 가능
CREATE POLICY "Readings are viewable by everyone"
  ON readings FOR SELECT
  TO public
  USING (true);