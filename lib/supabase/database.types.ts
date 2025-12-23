export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      tarot_cards: {
        Row: {
          id: string
          name: string
          name_ko: string
          image_url: string
          meaning_upright: string
          meaning_reversed: string
          keywords: string[]
          suit: string | null
          number: number | null
          arcana: 'major' | 'minor'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ko: string
          image_url: string
          meaning_upright: string
          meaning_reversed: string
          keywords: string[]
          suit?: string | null
          number?: number | null
          arcana: 'major' | 'minor'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          name_ko?: string
          image_url?: string
          meaning_upright?: string
          meaning_reversed?: string
          keywords?: string[]
          suit?: string | null
          number?: number | null
          arcana?: 'major' | 'minor'
          created_at?: string
        }
      }
      readings: {
        Row: {
          id: string
          user_id: string | null
          category: string
          concern: string
          card_id: string
          orientation: 'upright' | 'reversed'
          interpretation: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          category: string
          concern: string
          card_id: string
          orientation: 'upright' | 'reversed'
          interpretation: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          category?: string
          concern?: string
          card_id?: string
          orientation?: 'upright' | 'reversed'
          interpretation?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}