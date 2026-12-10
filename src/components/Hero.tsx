import { IconBriefcase, IconCheck, IconPin, IconSchool } from './Icons'
import { Workspace } from './Workspace'

/**
 * Recurso visual del hero: ilustración hecha con HTML/CSS (sin imágenes que descargar).
 * Muestra el flujo del producto: tu CV con IA -> una oferta FCT que encaja -> el centro.
 */
function HeroVisual() {
  return (
    <div className="hero-visual glass" role="img" aria-label="Ilustración: un CV técnico generado con IA que encaja con una oferta de prácticas FCT de frontend">
      <div className="hv-cv" aria-hidden="true">
        <div className="hv-cv-head">
          <span className="hv-avatar">LM</span>
          <span>
            <strong>Laura Martín</strong>
            <span>Técnica Superior en DAW</span>
          </span>
        </div>
        <span className="hv-line" />
        <span className="hv-line short" />
        <div className="hv-chips">
          <span>React</span><span>TypeScript</span><span>Node.js</span><span>MySQL</span>
        </div>
        <span className="hv-badge"><IconCheck /> CV compatible con ATS</span>
      </div>

      <div className="hv-offer" aria-hidden="true">
        <span className="ico"><IconBriefcase /></span>
        <span>
          <strong>Prácticas FCT · Frontend</strong>
          <span><IconPin /> Valencia · Híbrido</span>
        </span>
        <span className="hv-match">Encaja con tu perfil</span>
      </div>

      <div className="hv-school" aria-hidden="true">
        <span className="ico"><IconSchool /></span>
        <span>IES con FCT en tu provincia</span>
      </div>
    </div>
  )
}

/** Hero: pestaña activa (titular, propuesta de valor y CTA) + recurso visual */
export function Hero({ active }: { active: number }) {
  return (
    <div className="home-grid">
      <div className="panels">
        <Workspace active={active} />
      </div>
      <HeroVisual />
    </div>
  )
}
