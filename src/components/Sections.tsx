import type { ReactNode } from 'react'
import { FlowButton } from '@/components/ui/flow-button'
import {
  IconBriefcase, IconBuilding, IconCheck, IconClock, IconDoc, IconSchool, IconSpark, IconTarget, IconUser,
} from './Icons'

/* ---------- Presentación del producto: qué es, qué problema resuelve y para quién ---------- */

const PROFILES = [
  { icon: <IconUser />, title: 'Candidatos', text: 'Estudiantes de FP, titulados junior y personas en reconversión que buscan prácticas o su primer empleo.', href: '#cv' },
  { icon: <IconBuilding />, title: 'Empresas', text: 'Pymes tecnológicas que necesitan alumnado en prácticas FCT o perfiles junior con base práctica.', href: '/contact' },
  { icon: <IconSchool />, title: 'Centros formativos', text: 'Institutos y academias que gestionan las prácticas de su alumnado y quieren dar visibilidad a sus ciclos.', href: '/contact' },
]

function SectionHead({ eyebrow, id, title, lead }: { eyebrow: string; id: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="title">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}

export function Producto() {
  return (
    <section id="producto" className="section" aria-labelledby="producto-title">
      <SectionHead
        eyebrow="Qué es ImpulsaFP"
        id="producto-title"
        title="El puente entre la Formación Profesional y tu primer empleo tech"
        lead="Una plataforma que reúne en un solo sitio lo que necesitas para dar el salto: ofertas pensadas para perfiles sin experiencia, un currículum técnico listo para las empresas y los centros donde seguir formándote."
      />
      <div className="product-grid">
        <div className="problem glass">
          <h3>El problema</h3>
          <p>Encontrar empresa para las prácticas FCT o un primer empleo sin experiencia es difícil: las ofertas están dispersas, piden años de experiencia y los CV se pierden en los filtros automáticos (ATS) antes de que alguien los lea.</p>
          <h3>Nuestra solución</h3>
          <ul className="checks">
            <li><IconCheck /> Solo ofertas FCT y junior, sin requisitos de experiencia previa.</li>
            <li><IconCheck /> Un CV técnico generado con IA y optimizado para ATS.</li>
            <li><IconCheck /> Empresas, centros y alumnado conectados en la misma plataforma.</li>
          </ul>
        </div>

        <nav className="access glass" aria-labelledby="access-title">
          <h3 id="access-title">¿Para quién es?</h3>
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
    </section>
  )
}

/* ---------- Características y funcionalidades ---------- */

const FEATURES: { icon: ReactNode; title: string; text: string; points: string[]; href: string; cta: string }[] = [
  {
    icon: <IconBriefcase />, title: 'Bolsa de prácticas FCT y empleo junior',
    text: 'Vacantes de pymes tecnológicas pensadas para quien empieza.',
    points: ['Filtros por tecnología, tipo de puesto y modalidad', 'Presencial, híbrido o remoto', 'Postulación directa con tu CV'],
    href: '#ofertas', cta: 'Ver ofertas',
  },
  {
    icon: <IconDoc />, title: 'Generador de CV con IA',
    text: 'Tu currículum técnico en tres pasos, listo para enviar.',
    points: ['Prioriza tus proyectos y tu stack', 'Formato compatible con sistemas ATS', 'Descarga en PDF'],
    href: '#cv', cta: 'Crear mi CV',
  },
  {
    icon: <IconSchool />, title: 'Buscador de centros formativos',
    text: 'Encuentra dónde estudiar o especializarte.',
    points: ['Centros públicos, concertados y privados', 'Por especialidad y provincia', 'Modalidad presencial u online'],
    href: '#centros', cta: 'Buscar centros',
  },
]

export function Funcionalidades() {
  return (
    <section id="funcionalidades" className="section" aria-labelledby="func-title">
      <SectionHead
        eyebrow="Funcionalidades"
        id="func-title"
        title="Tres herramientas, un mismo objetivo"
        lead="Todo lo necesario para pasar del aula a la empresa, conectado entre sí: tu CV sirve para postularte a las ofertas y los centros te ayudan a completar tu formación."
      />
      <ul className="grid3 feature-list">
        {FEATURES.map((f) => (
          <li key={f.title} className="card glass">
            <span className="ico">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <ul className="checks small">
              {f.points.map((p) => <li key={p}><IconCheck /> {p}</li>)}
            </ul>
            <a className="more" href={f.href}>{f.cta} <span aria-hidden="true">→</span></a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Beneficios ---------- */

const BENEFITS = [
  { icon: <IconTarget />, title: 'Ofertas a tu medida', text: 'Nada de vacantes que piden cinco años de experiencia: solo prácticas FCT y puestos junior.' },
  { icon: <IconSpark />, title: 'Un CV que sí se lee', text: 'La IA ordena tus proyectos y competencias para superar los filtros automáticos de las empresas.' },
  { icon: <IconClock />, title: 'Menos tiempo buscando', text: 'Ofertas, currículum y centros en un mismo lugar, sin saltar entre portales.' },
  { icon: <IconBuilding />, title: 'Talento con base práctica', text: 'Las empresas encuentran perfiles junior formados en las tecnologías que usan cada día.' },
]

export function Beneficios() {
  return (
    <section id="beneficios" className="section" aria-labelledby="benef-title">
      <SectionHead eyebrow="Beneficios" id="benef-title" title="Por qué usar ImpulsaFP" />
      <ul className="benefits">
        {BENEFITS.map((b) => (
          <li key={b.title} className="benefit">
            <span className="ico">{b.icon}</span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Llamada a la acción final ---------- */

export function CtaFinal() {
  return (
    <section id="empezar" className="section" aria-labelledby="cta-title">
      <div className="cta-band glass">
        <div>
          <h2 id="cta-title">Da el primer paso hacia tu primer empleo tech</h2>
          <p>Crea tu CV técnico con IA y empieza a postularte a prácticas FCT y puestos junior hoy mismo.</p>
        </div>
        <div className="cta">
          <FlowButton text="Crear mi CV" href="#cv" />
          <a className="btn btn-ghost" href="/contact">Soy empresa o centro</a>
        </div>
      </div>
    </section>
  )
}
