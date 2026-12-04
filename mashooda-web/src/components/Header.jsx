import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Logo from './Logo.jsx'
import iconRecherche from '../assets/icons/recherche.svg'
import iconCompte from '../assets/icons/compte.svg'
import iconPanier from '../assets/icons/panier.svg'
import './Header.css'

const NAV = [
  { to: '/catalogue', label: 'Nos miels' },
  { to: '/coffret', label: 'Coffrets cadeaux' },
  { to: '/notre-histoire', label: 'Notre histoire' },
  { to: '/aide', label: 'Aide' },
]

/** Desktop / En-tête (composant Figma 50:6) — 88 px de haut. */
export default function Header({ cartCount = 0 }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSearch(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/catalogue?q=${encodeURIComponent(q)}` : '/catalogue')
  }

  return (
    <header className="header container">
      <Link to="/" className="header__logo" aria-label="Mashooda, accueil">
        <Logo height={32} />
      </Link>

      <nav className="header__nav" aria-label="Navigation principale">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `header__link${isActive ? ' is-active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="header__spacer" />

      <form className="header__search" role="search" onSubmit={handleSearch}>
        <img src={iconRecherche} alt="" width="20" height="20" />
        <input
          type="search"
          placeholder="Rechercher un miel"
          aria-label="Rechercher un miel"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      <Link to="/compte" className="header__account">
        <img src={iconCompte} alt="" width="22" height="22" />
        <span>Compte</span>
      </Link>

      <Link to="/panier" className="header__cart" aria-label={`Panier, ${cartCount} articles`}>
        <img src={iconPanier} alt="" width="20" height="20" />
        <span>{cartCount}</span>
      </Link>
    </header>
  )
}
