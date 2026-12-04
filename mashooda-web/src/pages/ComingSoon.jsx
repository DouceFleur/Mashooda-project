import { Link } from 'react-router-dom'

/** Page provisoire pour les écrans pas encore intégrés. */
export default function ComingSoon({ title }) {
  return (
    <section className="container" style={{ paddingBlock: 120, textAlign: 'center' }}>
      <h1 className="t-h1" style={{ color: 'var(--brand)' }}>
        {title}
      </h1>
      <p className="t-body" style={{ color: 'var(--ink-muted)', marginTop: 12 }}>
        Cet écran arrive bientôt.
      </p>
      <p style={{ marginTop: 24 }}>
        <Link to="/" className="text-link">
          Retour à l’accueil
        </Link>
      </p>
    </section>
  )
}
