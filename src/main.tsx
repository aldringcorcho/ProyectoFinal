import { hydrate, render } from 'preact'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!

// En producción el HTML viene prerenderizado -> hidratar; en dev -> montar
// (se comprueba un *elemento*: en dev el root solo contiene el comentario <!--app-html-->)
if (root.firstElementChild) hydrate(<App />, root)
else render(<App />, root)
