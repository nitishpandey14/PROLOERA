import { Component,type ReactNode } from 'react'
export class ErrorBoundary extends Component<{children:ReactNode},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){if(this.state.failed)return <main className="container error-container"><h1>Something went wrong.</h1><p>Please refresh the page and try again.</p><button className="btn btn-primary" onClick={()=>window.location.reload()}>Reload page</button></main>;return this.props.children}
}
