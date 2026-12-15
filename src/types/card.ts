// Search results return: ID, localId, name, image
export interface CardBrief {
  id: string
  localId: string
  name: string
  image?: string
}

// Category, stage, energyType, trainerType, hp, types, rarity, regulationMark, legal, set
export interface CardFull extends CardBrief {
  category: string          // "Pokemon" | "Trainer" | "Energy"
  stage?: string            // "Basic", "Stage1" 
  energyType?: string       // "Basic" | "Special"
  trainerType?: string
  hp?: number
  types?: string[]
  rarity?: string
  regulationMark?: string
  legal?: { standard: boolean; expanded: boolean }
  set: { id: string; name: string }
}