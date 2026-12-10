import type { ReactNode } from 'react'
import { FlowButton } from '@/components/ui/flow-button'
import { IconBriefcase, IconDoc, IconSchool } from './Icons'

const TOOLS: { id: string; icon: ReactNode; title: string; text: string; href: string; cta: string }[] = [
  {
    id: 'cv',
    icon: <IconDoc />,
    title: 'Currículum técnico con IA',
    text: 'Convierte tu formación y tus proyectos en un CV claro, en PDF y preparado para los filtros de selección (ATS).',
    href: 'acceso.html',
    cta: 'Crear mi CV',
  },
  {
    id: 'ofertas',
    icon: <IconBriefcase />,
    title: 'Ofertas de prácticas y empleo junior',
    text: 'Filtra vacantes por tecnología y tipo de puesto, y postúlate con tu CV en un solo paso.',
    href: 'ofertas.html',
    cta: 'Ver ofertas',
  },
  {
    id: 'centros',
    icon: <IconSchool />,
    title: 'Buscador de centros formativos',
    text: 'Encuentra ciclos y grados por especialidad, provincia y modalidad, y solicita información al centro.',
    href: 'centros.html',
    cta: 'Buscar centros',
  },
]

export function Tools() {
  return (
    <section aria-labelledby="tools-title">
      <p className="eyebrow">Qué puedes hacer</p>
      <h2 className="title" id="tools-title">Herramientas para dar el siguiente paso</h2>
      <div className="grid3">
        {TOOLS.map((t) => (
          <article className="card glass" id={t.id} key={t.id}>
            <div className="ico">{t.icon}</div>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <FlowButton text={t.cta} href={t.href} size="sm" className="more" />
          </article>
        ))}
      </div>
    </section>
  )
}
