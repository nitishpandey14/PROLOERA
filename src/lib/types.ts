export type Kind = 'services'|'projects'|'team'|'testimonials'|'faqs'|'process'
export const KINDS: Kind[] = ['services','projects','team','testimonials','faqs','process']
export type Company = {
  name:string; tagline:string; headline:string; about:string; mission:string; vision:string;
  instagram:string; email:string; phone:string; address:string; website:string; logo_url:string; brand_image_url:string
}
export type Content = {
  id:number; kind:Kind; slug:string; title:string; summary:string; body:string;
  image_url:string; link_url:string; role:string; display_order:number; published:boolean;
  created_at?:string; updated_at?:string
}
export type EnquiryDraft = {
  name:string; email:string; phone:string; company:string; service_slug:string;
  budget:string; timeline:string; message:string; consent:boolean
}
