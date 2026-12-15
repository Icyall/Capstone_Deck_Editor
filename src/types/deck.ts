export type Format = 'standard' | 'expanded'

// Small copy of the card info a deck needs, to display without the API
export interface CardSnapshot {
  name: string
  category: string
  stage?: string
  energyType?: string
  image?: string
  regulationMark?: string
  legal?: { standard: boolean; expanded: boolean }
}
//Holds cardId, count, and card snapshot
export interface DeckEntry {
  cardId: string
  count: number
  card: CardSnapshot
}
//Holds id, name, format, entries, createdAt, updatedAt
export interface Deck {
  id: string
  name: string
  format: Format
  entries: DeckEntry[]
  createdAt: string
  updatedAt: string
}
