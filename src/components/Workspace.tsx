import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { FlowButton } from '@/components/ui/flow-button'
import { IconBriefcase, IconDoc, IconSchool } from './Icons'

type Tab = { id: string; label: ReactNode; icon: ReactNode; content: ReactNode }

const STACK = ['HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'MySQL']

/* ---------- Paneles ---------- */

function OfertasPanel() {
  return (
    <>
      <div className="panel-head">
        <h2>Ofertas de prácticas FCT y empleo junior</h2>
        <p>Vacantes de pymes tecnológicas que no exigen experiencia previa. Filtra por tu stack y postúlate con tu CV.</p>
      </div>
      <form className="filters" action="ofertas.html" method="get">
        <div className="field">
          <label htmlFor="f-tech">Tecnología</label>
          <select id="f-tech" name="tecnologia" defaultValue="">
            <option value="">Cualquiera</option>
            {STACK.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-tipo">Tipo de puesto</label>
          <select id="f-tipo" name="tipo" defaultValue="">
            <option value="">Todos</option>
            <option>Prácticas FCT</option>
            <option>Junior</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-mod">Modalidad</label>
          <select id="f-mod" name="modalidad" defaultValue="">
            <option value="">Todas</option>
            <option>Presencial</option>
            <option>Híbrido</option>
            <option>Remoto</option>
          </select>
        </div>
        <FlowButton text="Buscar ofertas" type="submit" className="filters-submit" />
      </form>
    </>
  )
}

function CvPanel() {
  const steps = [
    { t: 'Tus datos y enlaces', d: 'Nombre, contacto, GitHub y LinkedIn.' },
    { t: 'Stack y proyectos', d: 'Las tecnologías que dominas y los proyectos del ciclo.' },
    { t: 'Genera y descarga', d: 'La IA lo ordena y lo exporta en PDF compatible con ATS.' },
  ]
  return (
    <>
      <div className="panel-head">
        <h2>Currículum técnico con IA</h2>
        <p>Tus proyectos primero. Si vienes de otro sector, esa experiencia se integra como competencias transversales.</p>
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.t}>
            <span className="step-n" aria-hidden="true">{i + 1}</span>
            <div>
              <strong>{s.t}</strong>
              <span>{s.d}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="panel-actions">
        <FlowButton text="Crear mi CV" href="acceso.html" />
      </div>
    </>
  )
}

function CentrosPanel() {
  return (
    <>
      <div className="panel-head">
        <h2>Buscador de centros formativos</h2>
        <p>Encuentra dónde estudiar, consulta planes de estudio y pide información directamente al centro.</p>
      </div>
      <form className="filters" action="centros.html" method="get">
        <div className="field">
          <label htmlFor="c-tipo">Tipo de estudio</label>
          <select id="c-tipo" name="tipo" defaultValue="">
            <option value="">Todos</option>
            <option>FP Grado Superior</option>
            <option>FP Grado Medio</option>
            <option>Universidad</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-esp">Especialidad</label>
          <select id="c-esp" name="especialidad" defaultValue="">
            <option value="">Todas</option>
            <option>DAW</option>
            <option>DAM</option>
            <option>ASIR</option>
            <option>Ingeniería Informática</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-prov">Provincia</label>
          <input id="c-prov" name="provincia" type="text" placeholder="Ej. Madrid" autoComplete="address-level2" />
        </div>
        <div className="field">
          <label htmlFor="c-mod">Modalidad</label>
          <select id="c-mod" name="modalidad" defaultValue="">
            <option value="">Todas</option>
            <option>Presencial</option>
            <option>Online</option>
          </select>
        </div>
        <FlowButton text="Buscar centros" type="submit" className="filters-submit" />
      </form>
    </>
  )
}

const TABS: Tab[] = [
  { id: 'ofertas', label: 'Ofertas', icon: <IconBriefcase />, content: <OfertasPanel /> },
  { id: 'cv', label: <><span className="tab-extra">Generador de </span>CV</>, icon: <IconDoc />, content: <CvPanel /> },
  { id: 'centros', label: 'Centros', icon: <IconSchool />, content: <CentrosPanel /> },
]

/**
 * Pestañas tipo "carpeta": la activa se une al panel.
 * Accesible (patrón WAI-ARIA Tabs): flechas ←/→, Inicio/Fin, y se sincroniza con el #hash de la URL
 * para que los enlaces de la barra superior (#ofertas, #cv, #centros) abran su pestaña.
 */
export function Workspace() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const fromHash = () => {
      const i = TABS.findIndex((t) => `#${t.id}` === window.location.hash)
      if (i >= 0) setActive(i)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const select = (i: number, focus = false) => {
    setActive(i)
    history.replaceState(null, '', `#${TABS[i].id}`)
    if (focus) tabRefs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TABS.length - 1
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next, true)
  }

  return (
    <section className="workspace glass" aria-label="Herramientas de ImpulsaFP">
      {/* Anclas visibles para los enlaces de la barra (#ofertas, #cv, #centros): llevan aquí y abren su pestaña */}
      {TABS.map((t) => <span key={t.id} id={t.id} className="anchor" />)}
      <div className="tablist" role="tablist" aria-label="Herramientas" onKeyDown={onKeyDown}>
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabRefs.current[i] = el }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            className="tab"
            onClick={() => select(i)}
          >
            <span className="tab-ico" aria-hidden="true">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          className="tabpanel"
          hidden={active !== i}
          tabIndex={0}
        >
          {t.content}
        </div>
      ))}
    </section>
  )
}
