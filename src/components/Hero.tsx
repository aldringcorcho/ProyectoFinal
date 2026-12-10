import { IconBuilding, IconSchool, IconUser } from './Icons'
import { Workspace } from './Workspace'

const PROFILES = [
  { icon: <IconUser />, title: 'Soy candidato', text: 'Crea tu CV y postúlate a prácticas o empleo', href: 'acceso.html' },
  { icon: <IconBuilding />, title: 'Soy empresa', text: 'Publica vacantes FCT y puestos junior', href: 'acceso-instituciones.html' },
  { icon: <IconSchool />, title: 'Soy centro formativo', text: 'Da visibilidad a tus ciclos y grados', href: 'acceso-instituciones.html' },
]

/** Home tipo aplicación: contenido de la pestaña activa + accesos por perfil al lado */
export function Hero({ active }: { active: number }) {
  return (
    <div className="home-grid">
      <div className="panels">
        <Workspace active={active} />
      </div>

      <nav className="access glass" aria-labelledby="access-title">
        <h2 id="access-title">Accede según tu perfil</h2>
        <ul>
          {PROFILES.map((p) => (
            <li key={p.title}>
              <a href={p.href}>
                <span className="ico">{p.icon}</span>
                <span>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </span>
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
