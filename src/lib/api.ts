import type { Company, Content, EnquiryDraft, Kind } from './types'

const configured = (import.meta.env.VITE_API_BASE_URL || '').trim()
export const API_ENABLED = Boolean(configured && (configured.startsWith('/') && !configured.startsWith('//') || configured.startsWith('https://') || import.meta.env.DEV && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(configured)))
export const API_BASE = (configured || '/api/v1/').replace(/\/+$/, '') + '/' 
export class ApiError extends Error {
  readonly status:number
  constructor(message:string, status:number) { super(message); this.status=status; this.name='ApiError' }
}
function errorMessage(data:unknown): string {
  if (typeof data === 'string') return data
  if (Array.isArray(data)) return data.map(errorMessage).join(' ')
  if (data && typeof data === 'object') {
    return Object.entries(data).map(([name, value]) => name==='detail' ? errorMessage(value) : name.replaceAll('_',' ')+': '+errorMessage(value)).join('; ')
  }
  return 'Something went wrong. Please try again.'
}
export async function request<T>(path:string, options:RequestInit={}, expectedStatus?:number):Promise<T> {
  if(!API_ENABLED) throw new ApiError('The enquiry service is not connected yet. Please contact us directly on Instagram.',0)
  const controller=new AbortController()
  const timeout=window.setTimeout(()=>controller.abort(),8000)
  try {
    const headers=new Headers(options.headers)
    headers.set('Accept','application/json')
    if(options.body) headers.set('Content-Type','application/json')
    const response=await fetch(API_BASE+path.replace(/^\//,''),{...options,headers,signal:controller.signal})
    if(response.status===204 && !expectedStatus) return undefined as T
    const data=await response.json().catch(()=>null)
    if(!response.ok) throw new ApiError(data ? errorMessage(data) : 'The server could not complete your request.',response.status)
    if(expectedStatus && response.status!==expectedStatus) throw new ApiError('The server did not confirm that the enquiry was saved.',response.status)
    if(data===null) throw new ApiError('Unexpected server response. Check the Django API and URL.',response.status)
    return data as T
  } catch(e) {
    if(e instanceof ApiError) throw e
    throw new ApiError('Could not connect to the Django backend. Check that it is running and try again.',0)
  } finally { window.clearTimeout(timeout) }
}
const body = (value:unknown) => JSON.stringify(value)
export const publicApi = {
  company:()=>request<Company>('company/'),
  content:(kind:Kind)=>request<Content[]>('content/'+kind+'/'),
  enquiry:async(data:EnquiryDraft)=>{ const result=await request<{id:string; status:string; message:string}>('enquiries/',{method:'POST',body:body(data)},201); if(typeof result.id!=='string'||!result.id||result.status!=='received') throw new ApiError('The server did not confirm the enquiry. Please contact us directly.',201); return result },
}
