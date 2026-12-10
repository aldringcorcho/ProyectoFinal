import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bot, Send, X } from 'lucide-react'

type Msg = { from: 'bot' | 'user'; text: string; link?: { href: string; label: string } }

const SUGGESTIONS = ['¿Cómo creo mi CV?', '¿Qué son las prácticas FCT?', 'Buscar un centro', 'Soy empresa']

/**
 * Respuestas locales de demostración.
 * TODO: sustituir por una llamada a un endpoint propio (backend) que hable con el modelo de IA.
 * La clave de la API nunca debe ir en el frontend.
 */
function reply(q: string): Msg {
  const t = q.toLowerCase()
  if (/cv|curr[ií]cul/.test(t))
    return { from: 'bot', text: 'Con el generador de CV rellenas tu formación y tus proyectos, y la IA los ordena en un PDF preparado para los filtros ATS. Tu experiencia anterior aparece como competencias transversales.', link: { href: 'acceso.html', label: 'Crear mi CV' } }
  if (/fct|pr[aá]ctica/.test(t))
    return { from: 'bot', text: 'La FCT (Formación en Centros de Trabajo) son las prácticas obligatorias de la FP. En el tablón puedes filtrar ofertas FCT por tecnología y postularte con tu CV en un clic.', link: { href: 'ofertas.html', label: 'Ver ofertas FCT' } }
  if (/oferta|empleo|trabajo|junior/.test(t))
    return { from: 'bot', text: 'En el tablón de ofertas encontrarás puestos junior y de prácticas que no exigen experiencia previa. Filtra por stack (Node.js, React, MySQL…) y tipo de puesto.', link: { href: 'ofertas.html', label: 'Ir al tablón' } }
  if (/centro|estudi|ciclo|grado|formaci/.test(t))
    return { from: 'bot', text: 'Puedes buscar centros por tipo de estudio, especialidad, provincia y modalidad, y pedirles información directamente desde su ficha.', link: { href: 'centros.html', label: 'Buscar centros' } }
  if (/empresa|instituto|instituci|publicar/.test(t))
    return { from: 'bot', text: 'Empresas y centros tienen un panel verificado para publicar vacantes o formaciones y gestionar las solicitudes que reciben.', link: { href: 'acceso-instituciones.html', label: 'Acceso instituciones' } }
  return { from: 'bot', text: 'Puedo ayudarte con tu CV, las ofertas de prácticas y empleo junior, o la búsqueda de centros formativos. ¿Sobre qué quieres saber más?' }
}

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: '¡Hola! Soy el asistente de ImpulsaFP. Te ayudo con tu CV, ofertas de prácticas y centros de formación.' },
  ])
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fabRef = useRef<HTMLButtonElement>(null)
  const [alive, setAlive] = useState(false)

  // El botón empieza a flotar con la primera interacción, no durante la carga (rendimiento)
  useEffect(() => {
    const wake = () => setAlive(true)
    const opts = { once: true, passive: true } as const
    window.addEventListener('scroll', wake, opts)
    window.addEventListener('pointermove', wake, opts)
    window.addEventListener('touchstart', wake, opts)
    window.addEventListener('keydown', wake, { once: true })
    return () => {
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('touchstart', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        fabRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const ask = (q: string) => {
    const text = q.trim()
    if (!text || typing) return
    setMsgs((m) => [...m, { from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMsgs((m) => [...m, reply(text)])
      setTyping(false)
    }, 700)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    ask(input)
  }

  return (
    <div className="assistant">
      <div
        id="assistant-panel"
        className={open ? 'assistant-panel glass is-open' : 'assistant-panel glass'}
        role="dialog"
        aria-label="Asistente de ImpulsaFP"
        inert={!open}
      >
        <div className="assistant-head">
          <span className="assistant-avatar" aria-hidden="true"><Bot /></span>
          <div>
            <strong>Asistente ImpulsaFP</strong>
            <span className="assistant-status">En línea</span>
          </div>
          <button type="button" className="icon-btn assistant-close" onClick={() => setOpen(false)} aria-label="Cerrar asistente">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="assistant-body" ref={listRef} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`bubble ${m.from}`}>
              <p>{m.text}</p>
              {m.link && <a href={m.link.href}>{m.link.label} →</a>}
            </div>
          ))}
          {typing && (
            <div className="bubble bot typing" aria-label="El asistente está escribiendo">
              <i /><i /><i />
            </div>
          )}
          {msgs.length === 1 && (
            <div className="chips">
              {SUGGESTIONS.map((s) => (
                <button type="button" key={s} onClick={() => ask(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="assistant-form" onSubmit={onSubmit}>
          <label htmlFor="assistant-input" className="sr-only">Escribe tu pregunta</label>
          <input
            id="assistant-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta…"
            autoComplete="off"
          />
          <button type="submit" className="assistant-send" aria-label="Enviar" disabled={!input.trim() || typing}>
            <Send aria-hidden="true" />
          </button>
        </form>
      </div>

      <button
        ref={fabRef}
        type="button"
        className={`assistant-fab${open ? ' is-open' : ''}${alive ? ' is-alive' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        aria-label={open ? 'Cerrar asistente' : 'Abrir asistente de IA'}
      >
        <span className="fab-icon fab-bot"><Bot aria-hidden="true" /></span>
        <span className="fab-icon fab-x"><X aria-hidden="true" /></span>
      </button>
    </div>
  )
}
