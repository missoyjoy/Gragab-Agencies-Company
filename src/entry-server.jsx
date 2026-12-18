import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export { renderHead, pageUrl } from './seo/head.js'
export { BUSINESS, FAQS, PAGES, SITE_URL } from './seo/site.js'

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
