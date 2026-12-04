import ombre from '../assets/illustrations/pot-ombre.svg'
import embleme from '../assets/illustrations/pot-embleme.svg'
import './HoneyJar.css'

const BASE_W = 200
const BASE_H = 230

/**
 * Illustration / Pot de miel (composant Figma 31:56).
 * Dessiné sur une base de 200 × 230 px puis mis à l'échelle.
 * teinte : 'clair' | 'ambre' | 'fonce'
 */
export default function HoneyJar({ height = BASE_H, teinte = 'ambre', className = '', style }) {
  const scale = height / BASE_H
  return (
    <div
      className={`jar ${className}`}
      style={{ width: BASE_W * scale, height, ...style }}
      aria-hidden="true"
    >
      <div className={`jar__art jar--${teinte}`} style={{ transform: `scale(${scale})` }}>
        <div className="jar__ombre">
          <img src={ombre} alt="" />
        </div>
        <div className="jar__miel" />
        <div className="jar__reflet-verre" />
        <div className="jar__reflet" />
        <div className="jar__reflet-droit" />
        <div className="jar__col" />
        <div className="jar__couvercle" />
        <div className="jar__reflet-couvercle" />
        <div className="jar__etiquette" />
        <div className="jar__filet" />
        <img className="jar__embleme" src={embleme} alt="" />
      </div>
    </div>
  )
}
