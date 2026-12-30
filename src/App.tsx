import { Routes,Route,Link } from 'react-router-dom'
import Layout,{ScrollTop} from './components/Layout'
import { Analytics } from './components/Analytics'
import { PageMeta } from './components/PageMeta'
import Home from './pages/Home'
import ServicesPage,{ServiceDetail} from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import FaqPage from './pages/FaqPage'
import TeamPage from './pages/TeamPage'
function NotFound(){return <section className="section container"><h1>Page not found</h1><p>We couldn't find that page.</p><Link className="btn btn-primary" to="/">Back to home</Link></section>}
export default function App(){return <><ScrollTop/><PageMeta/><Analytics/><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="services" element={<ServicesPage/>}/><Route path="services/:slug" element={<ServiceDetail/>}/><Route path="portfolio" element={<PortfolioPage/>}/><Route path="about" element={<AboutPage/>}/><Route path="team" element={<TeamPage/>}/><Route path="contact" element={<ContactPage/>}/><Route path="faq" element={<FaqPage/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></>}
