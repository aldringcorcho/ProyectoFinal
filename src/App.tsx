import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { Assistant } from './components/Assistant'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      <Header />
      <main id="main" className="wrap">
        <Hero />
      </main>
      <Footer />
      <Assistant />
    </>
  )
}
