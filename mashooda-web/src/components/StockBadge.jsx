import './StockBadge.css'

/** Pastille d'état du lot : « En stock » (vert) ou « N pots » restants (orange). */
export default function StockBadge({ stock }) {
  const low = typeof stock === 'number'
  return (
    <span className={`stock-badge t-caption ${low ? 'stock-badge--low' : 'stock-badge--ok'}`}>
      {low ? `${stock} pots` : 'En stock'}
    </span>
  )
}
