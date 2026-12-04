import ombre from '../assets/illustrations/coffret-ombre.svg'
import noeud from '../assets/illustrations/noeud.svg'
import HoneyJar from './HoneyJar.jsx'
import './GiftBox.css'

const BASE_W = 413.913
const BASE_H = 280

/** Illustration / Coffret cadeau (composant Figma 31:57) : trois pots, ruban or, carte. */
export default function GiftBox({ height = BASE_H }) {
  const scale = height / BASE_H
  return (
    <div className="giftbox" style={{ width: BASE_W * scale, height }} aria-hidden="true">
      <div className="giftbox__art" style={{ transform: `scale(${scale})` }}>
        <div className="giftbox__ombre">
          <img src={ombre} alt="" />
        </div>
        <div className="giftbox__coffret" />
        <HoneyJar height={146.087} teinte="clair" className="giftbox__pot" style={{ left: 58.43 }} />
        <HoneyJar height={146.087} teinte="ambre" className="giftbox__pot" style={{ left: 163.13 }} />
        <HoneyJar height={146.087} teinte="fonce" className="giftbox__pot" style={{ left: 267.83 }} />
        <div className="giftbox__ruban" />
        <img className="giftbox__noeud" src={noeud} alt="" />
        <div className="giftbox__carte" />
      </div>
    </div>
  )
}
