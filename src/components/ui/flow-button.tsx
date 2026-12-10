/**
 * FlowButton — botón con relleno circular que "fluye" desde el centro al pasar el ratón,
 * y una flecha que cruza de derecha a izquierda. 100 % CSS (Tailwind), sin JS ni WebGL.
 *
 * Adaptado del componente original:
 * - `href`: renderiza un <a> (para navegar hay que usar enlaces reales, no <button>).
 * - `size`: "sm" para la barra superior, "md" por defecto.
 * - Colores por variables CSS: se adapta al tema claro/oscuro.
 * - Mismo efecto con el foco del teclado (focus-visible), no solo con hover.
 */
'use client'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type FlowButtonProps = {
  text?: ReactNode
  href?: string
  size?: 'sm' | 'md'
  className?: string
  onClick?: () => void
  /** Solo para <button>: "submit" para enviar formularios */
  type?: 'button' | 'submit'
}

const SIZE = {
  sm: 'px-7 py-2 text-sm',
  md: 'px-8 py-3 text-[15px]',
} as const

export function FlowButton({ text = 'Modern Button', href, size = 'md', className, onClick, type = 'button' }: FlowButtonProps) {
  const classes = cn(
    'group relative inline-flex items-center gap-1 overflow-hidden whitespace-nowrap rounded-[100px] border-[1.5px] border-[color:var(--fb-border)] bg-[var(--fb-bg)] font-semibold text-[color:var(--text)] backdrop-blur-md cursor-pointer',
    'transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)]',
    'hover:border-transparent hover:text-white hover:rounded-[12px] focus-visible:border-transparent focus-visible:text-white focus-visible:rounded-[12px] active:scale-[0.95]',
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--primary)]',
    SIZE[size],
    className,
  )

  const inner = (
    <>
      {/* Flecha izquierda (entra al hacer hover) */}
      <ArrowRight
        aria-hidden="true"
        className="absolute left-[-25%] z-[9] h-4 w-4 fill-none stroke-[color:var(--text)] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:left-4 group-hover:stroke-white group-focus-visible:left-4 group-focus-visible:stroke-white"
      />

      {/* Texto */}
      <span className="relative z-[1] -translate-x-3 transition-all duration-[800ms] ease-out group-hover:translate-x-3 group-focus-visible:translate-x-3">
        {text}
      </span>

      {/* Círculo de relleno */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[var(--fill)] opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:h-[640px] group-hover:w-[640px] group-hover:opacity-100 group-focus-visible:h-[640px] group-focus-visible:w-[640px] group-focus-visible:opacity-100"
      />

      {/* Flecha derecha (sale al hacer hover) */}
      <ArrowRight
        aria-hidden="true"
        className="absolute right-4 z-[9] h-4 w-4 fill-none stroke-[color:var(--text)] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:right-[-25%] group-hover:stroke-white group-focus-visible:right-[-25%] group-focus-visible:stroke-white"
      />
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type} className={classes} onClick={onClick}>
      {inner}
    </button>
  )
}

export default FlowButton
