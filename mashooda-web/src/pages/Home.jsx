import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import HoneyJar from '../components/HoneyJar.jsx'
import GiftBox from '../components/GiftBox.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import heroCercle from '../assets/illustrations/hero-cercle.svg'
import iconCertifie from '../assets/icons/certifie.svg'
import iconOrigine from '../assets/icons/origine.svg'
import iconLivraison from '../assets/icons/livraison.svg'
import iconEtoile from '../assets/icons/etoile.svg'
import './Home.css'

const PROOFS = [
  { icon: iconCertifie, title: 'Certifié par lot', text: 'Chaque lot est numéroté et analysé' },
  { icon: iconOrigine, title: 'Origine tracée', text: 'Du rucher au pot, nous nommons la région' },
  { icon: iconLivraison, title: 'Livraison à Dakar', text: 'Sous 48 h, et partout au Sénégal' },
]

const REVIEWS = [
  {
    author: 'Awa N., Dakar',
    rating: 5,
    text: '« Le goût est franc et la texture parfaite. On sent que c’est du vrai miel, pas du sirop. »',
  },
  {
    author: 'Mariama S., Thiès',
    rating: 5,
    text: '« Le coffret était magnifique, ma mère a adoré la carte personnalisée. »',
  },
  {
    author: 'Cheikh D., Saly',
    rating: 5,
    text: '« Je commande pour mon restaurant depuis six mois, la qualité ne bouge pas. »',
  },
]

/** D1 · Accueil (Figma 50:101) */
export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="home-hero container">
        <div className="home-hero__text">
          <p className="t-overline home-hero__overline">Récolte 2026</p>
          <h1 className="t-display home-hero__title">Le miel pur du Sénégal</h1>
          <p className="t-body-lg home-hero__lead">
            Certifié par lot, récolté à la main chez nos apiculteurs, livré dans un écrin soigné.
            Chaque pot porte son numéro de lot et son certificat d’analyse.
          </p>
          <div className="home-hero__actions">
            <Button to="/catalogue">Découvrir les miels</Button>
            <Button to="/coffret" variant="gold-outline">
              Composer un coffret
            </Button>
          </div>
        </div>
        <div className="home-hero__visual">
          <img className="home-hero__circle" src={heroCercle} alt="" />
          <HoneyJar height={340} teinte="ambre" />
        </div>
      </section>

      {/* Preuves de confiance */}
      <section className="home-proofs container" aria-label="Nos engagements">
        {PROOFS.map((p) => (
          <div key={p.title} className="home-proofs__item">
            <span className="home-proofs__pill">
              <img src={p.icon} alt="" width="24" height="24" />
            </span>
            <div className="home-proofs__text">
              <p className="t-body-strong">{p.title}</p>
              <p className="t-body-sm home-muted">{p.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Produits phares */}
      <section className="home-section container">
        <div className="home-section__head">
          <div className="home-section__titles">
            <h2 className="t-h2 home-brand">Nos miels</h2>
            <p className="t-body home-muted">Quatre récoltes, quatre caractères.</p>
          </div>
          <Link to="/catalogue" className="text-link">
            Voir tout le catalogue
          </Link>
        </div>
        <div className="home-products">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Coffret cadeau */}
      <section className="home-gift container">
        <div className="home-gift__text">
          <p className="t-overline home-gift__overline">L'art d'offrir</p>
          <h2 className="t-h1 home-gift__title">Composez votre coffret cadeau</h2>
          <p className="t-body home-gift__lead">
            Deux, trois ou quatre pots choisis par vous, un habillage à votre goût, une étiquette au
            nom du destinataire et une carte à votre message.
          </p>
          <Button to="/coffret">Composer un coffret</Button>
        </div>
        <div className="home-gift__visual">
          <GiftBox height={280} />
        </div>
      </section>

      {/* Notre histoire */}
      <section className="home-story container">
        <div className="home-story__visual">
          <HoneyJar height={180} teinte="clair" />
          <HoneyJar height={180} teinte="ambre" />
          <HoneyJar height={180} teinte="fonce" />
        </div>
        <div className="home-story__text">
          <p className="t-overline home-accent">Notre histoire</p>
          <h2 className="t-h2 home-brand">Du rucher au pot, sans détour</h2>
          <p className="t-body">
            Nous travaillons avec des apiculteurs du Sine-Saloum et de Casamance. Chaque récolte est
            filtrée à froid, mise en pot par lot, puis analysée. Le numéro du lot figure sur
            l’étiquette et dans votre reçu.
          </p>
          <Link to="/apiculteurs" className="text-link">
            Découvrir nos apiculteurs
          </Link>
        </div>
      </section>

      {/* Avis clients */}
      <section className="home-section container">
        <div className="home-section__head">
          <div className="home-section__titles">
            <h2 className="t-h2 home-brand">Ce qu’en disent nos clients</h2>
            <p className="t-body home-muted">Note moyenne de 4,8 sur 72 avis.</p>
          </div>
        </div>
        <div className="home-reviews">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="home-review">
              <div className="home-review__stars" aria-label={`${r.rating} étoiles sur 5`}>
                {Array.from({ length: r.rating }, (_, i) => (
                  <img key={i} src={iconEtoile} alt="" width="18" height="18" />
                ))}
              </div>
              <blockquote className="t-body">{r.text}</blockquote>
              <figcaption className="t-caption home-muted">{r.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  )
}
