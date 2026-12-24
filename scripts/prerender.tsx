import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'
import { SiteDataProvider } from '../src/lib/siteData'
export function renderPage(pathname:string){
  return renderToString(createElement(MemoryRouter,{initialEntries:[pathname]},createElement(SiteDataProvider,{children:createElement(App)})))
}
