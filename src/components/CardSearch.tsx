import { useEffect, useState } from 'react'
import type { CardBrief } from '../types/card'
import { searchCards, PAGE_SIZE } from '../services/tcgdexService'
import CardTile from './CardTile'

interface Props {
  onAdd?: (card: CardBrief) => void
}
//Search box and results
export default function CardSearch({ onAdd }: Props) {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [results, setResults] = useState<CardBrief[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const q = query.trim()
  const term = q.length >= 2 ? q : ''   // empty term = browse all cards
  const browsing = term === ''

  useEffect(() => {
    // Browse loads right away; typing waits after the user stops
    const timer = setTimeout(() => {
      setLoading(true)
      setError(null)
      searchCards(term, page)
        .then(setResults)
        .catch(err => setError(err.message))
        .finally(() => setLoading(false))
    }, browsing ? 0 : 300)
    return () => clearTimeout(timer)
  }, [term, page, browsing])

  // When browsing, show cards that have a picture
  const shown = browsing ? results.filter(c => c.image) : results

  return (
    <div>
      <input
        className="search-box"
        placeholder="Search cards (e.g. Pikachu)"
        value={query}
        onChange={e => { setQuery(e.target.value); setPage(1) }}
      />

      <p>{browsing ? 'Browse all cards' : `Results for "${term}"`}</p>

      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && shown.length === 0 && <p>No cards found.</p>}

      <div className="card-grid">
        {shown.map(card => <CardTile key={card.id} card={card} onAdd={onAdd} />)}
      </div>

      {results.length > 0 && (
        <div className="pager">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
          <span>Page {page}</span>
          <button disabled={results.length < PAGE_SIZE} onClick={() => setPage(p => p + 1)}>Next →</button>
        </div>
      )}
    </div>
  )
}