import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { FlowButton } from '@/components/ui/flow-button'
import { TabList } from '@/tabs'

function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    /* modo privado: no se guarda, pero el cambio funciona */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B1120' : '#F6F8FB')
}

/**
 * Barra superior fija:
 * - Se encoge al bajar y vuelve a su tamaño al subir (position: fixed -> sin CLS).
 * - Pestañas principales (Ofertas, CV con IA, Centros) en el centro; el contenido cambia según la activa.
 * - En móvil las pestañas pasan a una barra inferior y los accesos a un menú desplegable.
 */
export function Header({ active, select }: { active: number; select: (i: number) => void }) {
  const [compact, setCompact] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Encoger / agrandar según la dirección del scroll
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      if (y < 24) setCompact(false)
      else if (y > lastY + 4) {
        setCompact(true)
        setOpen(false) // al bajar se cierra el menú
      } else if (y < lastY - 4) setCompact(false)
      lastY = y
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar el menú con Escape o al hacer clic fuera
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header ref={headerRef} className={compact && !open ? 'site-header is-compact' : 'site-header'}>
      <nav className="nav glass" aria-label="Principal">
        <a className="logo" href="/" aria-label="ImpulsaFP, inicio">
          <i aria-hidden="true">I</i>ImpulsaFP
        </a>
        <TabList active={active} select={select} variant="top" />
        <div className="actions">
          <a className="btn btn-ghost" href="acceso-instituciones.html">Acceso Centros / Instituciones</a>
          <FlowButton
            text={<><span className="hidden sm:inline">Registrarse / </span>Iniciar sesión</>}
            href="acceso.html"
            size="sm"
            className="header-cta"
          />
          <button type="button" className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Cambiar entre tema claro y oscuro">
            <Moon className="i-moon" aria-hidden="true" />
            <Sun className="i-sun" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={open ? 'mobile-menu glass is-open' : 'mobile-menu glass'} inert={!open}>
        <div className="menu-ctas">
          <a className="btn btn-ghost" href="acceso-instituciones.html" onClick={close}>Acceso Centros / Instituciones</a>
          <FlowButton text="Registrarse / Iniciar sesión" href="acceso.html" onClick={close} className="menu-login" />
        </div>
      </div>
    </header>
  )
}
