const COLS = [
  { title: 'Producto', links: [['#ofertas', 'Ofertas FCT y junior'], ['#cv', 'CV con IA'], ['#centros', 'Centros formativos']] },
  { title: 'ImpulsaFP', links: [['/about', 'Sobre ImpulsaFP'], ['/contact', 'Contacto'], ['/privacy', 'Privacidad']] },
  { title: 'Recursos', links: [['#funcionalidades', 'Funcionalidades'], ['#beneficios', 'Beneficios'], ['/llms.txt', 'Guía para agentes IA']] },
]

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="logo" href="/"><i aria-hidden="true">I</i>ImpulsaFP</a>
          <p>Prácticas FCT, empleo junior y formación para perfiles que empiezan en tecnología.</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 ImpulsaFP · Proyecto Final de ciclo formativo</span>
        <span>Hecho en España</span>
      </div>
    </footer>
  )
}
