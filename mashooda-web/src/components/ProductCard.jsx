import { Link } from 'react-router-dom'
import HoneyJar from './HoneyJar.jsx'
import StockBadge from './StockBadge.jsx'
import { formatPrice } from '../data/products.js'
import './ProductCard.css'

/** Carte produit (composant Figma 7:3) : visuel, nom, poids, référence, prix et état du lot. */
export default function ProductCard({ product }) {
  return (
    <Link to={`/produit/${product.slug}`} className="product-card">
      <div className="product-card__photo">
        <HoneyJar height={104} teinte={product.teinte} className="product-card__jar" />
      </div>
      <div className="product-card__info">
        <p className="t-body-strong">{product.name}</p>
        <p className="product-card__meta t-caption">
          Pot de {product.weight} · {product.sku}
        </p>
        <div className="product-card__price">
          <p className="t-price-sm">{formatPrice(product.price)}</p>
          <StockBadge stock={product.stock} />
        </div>
      </div>
    </Link>
  )
}
