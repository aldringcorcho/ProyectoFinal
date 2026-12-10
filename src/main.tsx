import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En producción el HTML viene prerenderizado -> hidratar; en dev -> montar
// (se comprueba un *elemento*: en dev el root solo contiene el comentario <!--app-html-->)
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
