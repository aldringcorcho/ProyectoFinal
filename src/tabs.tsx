import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { IconBriefcase, IconDoc, IconSchool } from './components/Icons'

export type TabDef = { id: string; label: string; icon: ReactNode }

/** Pestañas principales de la app. El contenido de cada una está en Workspace. */
export const TABS: TabDef[] = [
  { id: 'ofertas', label: 'Ofertas', icon: <IconBriefcase /> },
  { id: 'cv', label: 'CV con IA', icon: <IconDoc /> },
  { id: 'centros', label: 'Centros', icon: <IconSchool /> },
]

/**
 * Pestaña activa compartida entre la barra superior, la barra inferior (móvil) y el contenido.
 * Se sincroniza con el #hash de la URL: se puede enlazar directamente a /#cv o /#centros.
 */
export function useActiveTab() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const fromHash = () => {
      const i = TABS.findIndex((t) => `#${t.id}` === window.location.hash)
      if (i >= 0) setActive(i)
    }
    // Enlaces internos (#ofertas, #cv, #centros) desde cualquier sección: cambian de
    // pestaña y suben al hero, donde se ve su contenido.
    const onHashChange = () => {
      const i = TABS.findIndex((t) => `#${t.id}` === window.location.hash)
      if (i < 0) return
      setActive(i)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    fromHash()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const select = useCallback((i: number) => {
    setActive(i)
    history.replaceState(null, '', `#${TABS[i].id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return { active, select }
}

/**
 * Lista de pestañas accesible (patrón WAI-ARIA Tabs): flechas ←/→, Inicio/Fin.
 * `variant="top"` va en la barra superior; `variant="bottom"` es la barra inferior de móvil.
 */
export function TabList({ active, select, variant }: { active: number; select: (i: number) => void; variant: 'top' | 'bottom' }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const prefix = variant === 'top' ? 'tab' : 'btab'

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TABS.length - 1
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next)
    refs.current[next]?.focus()
  }

  return (
    <div className={`tabs tabs-${variant}`} role="tablist" aria-label="Secciones" onKeyDown={onKeyDown}>
      {TABS.map((t, i) => (
        <button
          key={t.id}
          ref={(el) => { refs.current[i] = el }}
          type="button"
          role="tab"
          id={`${prefix}-${t.id}`}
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
  )
}
