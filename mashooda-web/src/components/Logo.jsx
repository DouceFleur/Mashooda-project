import embleme from '../assets/logo/embleme.svg'
import l1 from '../assets/logo/lettre-1.svg'
import l2 from '../assets/logo/lettre-2.svg'
import l3 from '../assets/logo/lettre-3.svg'
import l4 from '../assets/logo/lettre-4.svg'
import l5 from '../assets/logo/lettre-5.svg'
import l6 from '../assets/logo/lettre-6.svg'
import l7 from '../assets/logo/lettre-7.svg'
import emblemeClair from '../assets/logo/embleme-clair.svg'
import c1 from '../assets/logo/lettre-clair-1.svg'
import c2 from '../assets/logo/lettre-clair-2.svg'
import c3 from '../assets/logo/lettre-clair-3.svg'
import c4 from '../assets/logo/lettre-clair-4.svg'
import c5 from '../assets/logo/lettre-clair-5.svg'
import c6 from '../assets/logo/lettre-clair-6.svg'
import c7 from '../assets/logo/lettre-clair-7.svg'
import './Logo.css'

// Positions des lettres du logotype (insets Figma : haut droite bas gauche)
const LETTER_INSETS = [
  '4.51% 84.34% 4.03% 0.68%',
  '27.76% 71.17% 4.16% 17.39%',
  '27.76% 59.63% 4.03% 30.25%',
  '4.51% 47.4% 4.03% 42.04%',
  '27.76% 26.19% 4.16% 54.01%',
  '4.51% 13.63% 4.16% 74.93%',
  '27.76% 0.8% 4.16% 87.76%',
]

const VARIANTS = {
  default: { embleme, letters: [l1, l2, l3, l4, l5, l6, l7] },
  clair: { embleme: emblemeClair, letters: [c1, c2, c3, c4, c5, c6, c7] },
}

/** Logo / Horizontal — proportions 906 × 150 du composant Figma. */
export default function Logo({ height = 32, variant = 'default' }) {
  const { embleme: emb, letters } = VARIANTS[variant]
  return (
    <span
      className="logo"
      style={{ height, width: (height * 906) / 150 }}
      role="img"
      aria-label="Mashooda"
    >
      <img className="logo__embleme" src={emb} alt="" />
      <span className="logo__type">
        {letters.map((src, i) => (
          <span key={i} style={{ inset: LETTER_INSETS[i] }}>
            <img src={src} alt="" />
          </span>
        ))}
      </span>
    </span>
  )
}
