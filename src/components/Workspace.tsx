import type { ReactNode } from 'react'
import { FlowButton } from '@/components/ui/flow-button'
import { TABS } from '@/tabs'

const STACK = ['HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'MySQL']

/* ---------- Paneles ---------- */

function OfertasPanel() {
  return (
    <>
      <div className="panel-head">
        <p className="eyebrow">Prácticas FCT · Empleo junior</p>
        <h1>Ofertas de prácticas FCT y empleo junior</h1>
        <p className="lead">Vacantes de pymes tecnológicas que no exigen experiencia previa. Filtra por tu stack y postúlate con tu CV.</p>
      </div>
      <form className="filters" data-cols="3" action="ofertas.html" method="get">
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
        <p className="eyebrow">Tu currículum</p>
        <h1>Currículum técnico con IA</h1>
        <p className="lead">Tus proyectos primero. Si vienes de otro sector, esa experiencia se integra como competencias transversales.</p>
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
        <p className="eyebrow">Formación</p>
        <h1>Buscador de centros formativos</h1>
        <p className="lead">Encuentra dónde estudiar, consulta planes de estudio y pide información directamente al centro.</p>
      </div>
      <form className="filters" data-cols="2" action="centros.html" method="get">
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

const PANELS: Record<string, ReactNode> = {
  ofertas: <OfertasPanel />,
  cv: <CvPanel />,
  centros: <CentrosPanel />,
}

/** Contenido de la pestaña activa. Las pestañas están en la barra superior (y abajo en móvil). */
export function Workspace({ active }: { active: number }) {
  return (
    <>
      {TABS.map((t, i) => (
        <section
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          className="tabpanel glass"
          hidden={active !== i}
          tabIndex={-1}
        >
          {PANELS[t.id]}
        </section>
      ))}
    </>
  )
}
