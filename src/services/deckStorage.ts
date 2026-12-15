import type { Deck } from '../types/deck'

const KEY = 'deckbuilder.decks'
//Reads text under deckbuilder.decks turns it back into objects
export function loadDecks(): Deck[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []   // corrupted or blocked storage start empty instead of crashing
  }
}
//Turns decks into text and saves it to local storage. 
export function saveDecks(decks: Deck[]) {
  localStorage.setItem(KEY, JSON.stringify(decks))
}