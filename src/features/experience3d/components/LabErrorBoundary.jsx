import { Component } from 'react'
import { Link } from 'react-router'

// Captura falhas de carregamento do módulo lazy e erros de rendering React.
// Falhas assíncronas do WebGL são tratadas no controlador da cena.
export default class LabErrorBoundary extends Component {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(this.state.failed)return <main lang="pt-PT" style={{padding:32}}><h1>Developer Lab indisponível</h1><p role="alert">Não foi possível carregar a experiência. O portefólio clássico permanece disponível.</p><button type="button" onClick={()=>window.location.reload()}>Recarregar página</button>{' '}<Link to="/">Voltar ao clássico</Link></main>
    return this.props.children
  }
}
