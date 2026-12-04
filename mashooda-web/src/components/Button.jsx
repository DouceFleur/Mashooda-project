import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Bouton Mashooda.
 * variant : 'gold' (fond or) | 'gold-outline' (contour or, sur fond sombre)
 * Avec `to`, rend un lien de routeur ; sinon un <button>.
 */
export default function Button({ variant = 'gold', to, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
