import type { MouseEvent } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import SearchPage from './pages/SearchPage'
import MyDecksPage from './pages/MyDecksPage'
import DeckEditorPage from './pages/DeckEditorPage'
import DeckViewPage from './pages/DeckViewPage'
import './App.css'
//It watches the URL and shows the page that matches it.
export default function App() {
  const navigate = useNavigate()

  // Runs only when the Search link is clicked
  function goToSearch(e: MouseEvent) {
    e.preventDefault()
    navigate('/', { state: { reset: Date.now() } })
  }

  return (
    <>
      <nav className="nav">
        <Link to="/" onClick={goToSearch}>Search</Link>
        <Link to="/decks">My Decks</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/decks" element={<MyDecksPage />} />
          <Route path="/decks/:id" element={<DeckViewPage />} />
          <Route path="/decks/:id/edit" element={<DeckEditorPage />} />
        </Routes>
      </main>
    </>
  )
}

