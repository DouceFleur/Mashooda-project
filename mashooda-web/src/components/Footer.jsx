import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import './Footer.css'

const COLUMNS = [
  {
    title: 'Boutique',
    links: [
      { to: '/catalogue', label: 'Nos miels' },
      { to: '/coffret', label: 'Coffrets cadeaux' },
      { to: '/achat-en-gros', label: 'Achat en gros' },
      { to: '/catalogue?tri=nouveautes', label: 'Nouveautés' },
    ],
  },
  {
    title: 'La marque',
    links: [
      { to: '/notre-histoire', label: 'Notre histoire' },
      { to: '/apiculteurs', label: 'Nos apiculteurs' },
      { to: '/qualite', label: 'Qualité et traçabilité' },
      { to: '/engagements', label: 'Engagements' },
    ],
  },
  {
    title: 'Aide',
    links: [
      { to: '/aide/livraison', label: 'Livraison et retours' },
      { to: '/compte', label: 'Suivre ma commande' },
      { to: '/aide/contact', label: 'Contact WhatsApp' },
      { to: '/cgv', label: 'CGV et mentions légales' },
    ],
  },
]

/** Desktop / Pied de page (composant Figma 50:51). */
export default function Footer() {
  return (
    <footer className="footer container">
      <div className="footer__columns">
        <div className="footer__brand">
          <Logo height={30} variant="clair" />
          <p className="t-body-sm">
            Miel pur, certifié, packaging premium. Récolté chez nos apiculteurs au Sénégal.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <p className="footer__col-title t-label">{col.title}</p>
            {col.links.map((l) => (
              <Link key={l.label} to={l.to} className="t-body-sm">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer__rule" />
      <div className="footer__legal t-caption">
        <p>© 2026 Mashooda · Dakar, Sénégal</p>
        <p>Paiement mobile money et carte bancaire</p>
      </div>
    </footer>
  )
}
