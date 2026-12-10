import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Producto, Funcionalidades, Beneficios, CtaFinal } from './components/Sections'
import { Footer } from './components/Footer'
import { Assistant } from './components/Assistant'
import { TabList, useActiveTab } from './tabs'

export default function App() {
  const { active, select } = useActiveTab()

  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      <Header active={active} select={select} />
      <main id="main" className="wrap">
        <Hero active={active} />
        <Producto />
        <Funcionalidades />
        <Beneficios />
        <CtaFinal />
      </main>
      <Footer />
      {/* Móvil: las pestañas pasan a una barra inferior tipo app */}
      <nav className="bottom-bar glass" aria-label="Secciones (móvil)">
        <TabList active={active} select={select} variant="bottom" />
      </nav>
      <Assistant />
    </>
  )
}
