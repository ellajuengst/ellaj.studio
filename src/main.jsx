import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { fitHighlights } from './highlight'
import { routes } from './routes'
import { restoreTheme } from './theme'
import '@fontsource-variable/afacad'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/global.css'
import './styles/theme-shade.css'

restoreTheme()
fitHighlights()

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
