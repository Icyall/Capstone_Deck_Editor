import { useLocation } from 'react-router-dom'
import CardSearch from '../components/CardSearch'

export default function SearchPage() {
  const location = useLocation()

  return (
    <>
      <h1>Card Search</h1>
      <CardSearch key={location.key} /> // New key on every "Search" click = fresh search box
    </>
  )
}