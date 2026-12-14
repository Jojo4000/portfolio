// Grafo conceptual da arquitetura descrita no catálogo real do portefólio.
// Não representa um trace de rede nem uma chamada real à API.
export const MODULES = Object.freeze([
  { id: 'data', label: 'DATA', title: 'Dados locais', description: 'O catálogo projects.js guarda a descrição, tecnologias e ligações dos projetos. É a fonte de conteúdo que continua disponível sem rede.' },
  { id: 'services', label: 'API', title: 'Serviços e metadados', description: 'A integração GitHub REST API enriquece os projetos com metadados. O portefólio existente usa cache e tratamento de falhas.' },
  { id: 'ui', label: 'UI', title: 'Interface React', description: 'Componentes, páginas e routing apresentam os dados do catálogo e os metadados disponíveis ao visitante.' },
].map(Object.freeze))
export const EDGES = Object.freeze([['data','ui'],['services','ui']].map(Object.freeze))
export const initialPortfolio = () => ({ module: null })
export function resolveModule(id) { return MODULES.find(module => module.id === id) ?? null }
export function portfolioReducer(state, action) {
  if (action.type === 'reset') return initialPortfolio()
  if (action.type !== 'select' || !resolveModule(action.id)) return state
  return state.module === action.id ? state : { module: action.id }
}
export function relatedModules(id) {
  return EDGES.filter(edge => edge.includes(id)).map(edge => edge.find(value => value !== id))
}
