import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from './routes'
import { initAnalytics } from './lib/analytics'
import './index.css'

// Picks up the pre-rendered router state from window.__staticRouterHydrationData automatically.
const router = createBrowserRouter(routes)

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Root element #root not found')

const app = <RouterProvider router={router} />

// Pre-rendered pages already contain the markup, so hydrate them; the dev server serves an empty root.
if (rootEl.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootEl, app)
} else {
    ReactDOM.createRoot(rootEl).render(app)
}

initAnalytics()
