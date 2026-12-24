import { Link } from 'react-router-dom'
import { safeHttpUrl } from '../lib/content'
import { useSiteData } from '../lib/siteData'
export function Brand({footer=false}:{footer?:boolean}) {
  const {company}=useSiteData()
  return <Link to="/" className={'brand'+(footer?' brand-footer':'')} aria-label="PROLOERA Home">
    {safeHttpUrl(company.logo_url) ? <img className="custom-logo" src={safeHttpUrl(company.logo_url)} alt={company.name} /> : <img className="brand-logo" width={160} height={29} src="/assets/proloera-logo.webp" alt="PROLOERA"/>}
  </Link>
}
