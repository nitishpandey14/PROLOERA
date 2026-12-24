import type { Company, Content, Kind } from './types'
export const defaultCompany: Company={
  name:'PROLOERA',tagline:"Create What's Next.",headline:'IT & Technology Company',
  about:'Building websites, software and digital products for a smarter tomorrow.',
  mission:'',vision:'',instagram:'https://www.instagram.com/proloera/',email:'',phone:'',address:'',website:'',logo_url:'',brand_image_url:'/assets/proloera-brand.webp'
}
const serviceData = [
  ['web-development','Web Development','High-performing websites and web applications built around your business.','From a compelling landing page to a custom full-stack web application, build a scalable online presence that connects your ideas with your users.'],
  ['software-solutions','Software Solutions','Custom software that simplifies complex workflows.','Explore practical software solutions for business processes, automation and management. Define the right architecture and build tools that fit how your business works.'],
  ['ui-ux-design','UI/UX Design','Digital experiences that look sharp and feel intuitive.','From wireframes and interface concepts to interactive prototypes, create user-focused design systems and digital experiences that are clear and easy to navigate.'],
  ['digital-products','Digital Products','Turn a product idea into something people can use.','Define your digital product, validate the core experience, and plan a clear path from your first concept to a functional product.'],
  ['technology-consulting','Technology Consulting','Make confident decisions about technology.','Identify the right technology approach for your goals, discuss architecture and tooling, and create a practical roadmap for your digital initiative.'],
]
function entry(kind:Kind,i:number,slug:string,title:string,summary:string,body=''):Content {return {id:-(i+1),kind,slug,title,summary,body,image_url:'',link_url:'',role:'',display_order:i,published:true}}
export const defaultServices=serviceData.map((d,i)=>entry('services',i,d[0],d[1],d[2],d[3]))
export const defaultProcess=[
  ['discover','Discover','Understand your business, users and requirements before we recommend a solution.'],
  ['design','Design','Map the experience, choose the right technology and align on a clear plan.'],
  ['develop','Develop','Build, iterate and test the product against agreed requirements.'],
  ['deliver','Deliver','Launch with confidence and discuss the support you need next.'],
].map((x,i)=>entry('process',i,x[0],x[1],x[2]))
export const defaultFaqs=[
  ['start','How do I start a project?','Share your idea and requirements through the enquiry form. We can then discuss scope and next steps.'],
  ['cost','How much does a project cost?','Pricing depends on complexity, scope and timeline. Tell us what you need so we can discuss a suitable estimate.'],
  ['timeline','How long does development take?','Timelines vary with the project requirements. The timeline is agreed after the scope is understood.'],
  ['services','Can you help with both design and development?','Yes. PROLOERA offers UI/UX design, web development, software solutions, digital products and technology consulting.'],
].map((x,i)=>entry('faqs',i,x[0],x[1],x[2]))
export function safeHttpUrl(input:string|undefined):string|undefined {
  try { const url=new URL(input||''); return url.protocol==='https:' && !url.username && !url.password ? url.href : undefined } catch { return undefined }
}
