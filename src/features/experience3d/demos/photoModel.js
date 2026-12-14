// Dados totalmente sintéticos: fingerprint simula um identificador de conteúdo.
// Não lemos EXIF, não calculamos hashes nem alteramos ficheiros reais.
export const PHOTOS = Object.freeze([
  { id: 'P01', name: 'serra.jpg', year: '2025', place: 'Porto', fingerprint: 'a', sky: '#9bbecf', mountain: '#456e76' },
  { id: 'P02', name: 'praia.jpg', year: '2026', place: 'Aveiro', fingerprint: 'b', sky: '#eab48c', mountain: '#805a72' },
  { id: 'P03', name: 'bosque.jpg', year: '2025', place: 'Aveiro', fingerprint: 'c', sky: '#adc2ae', mountain: '#4b7061' },
  { id: 'P04', name: 'rio.jpg', year: '2026', place: 'Porto', fingerprint: 'd', sky: '#b7b6dc', mountain: '#555889' },
  { id: 'P05', name: 'serra-copia.jpg', year: '2025', place: 'Porto', fingerprint: 'a', sky: '#9bbecf', mountain: '#456e76' },
  { id: 'P06', name: 'cidade.jpg', year: '2026', place: 'Porto', fingerprint: 'e', sky: '#e5c4a0', mountain: '#795e46' },
].map(Object.freeze))
export const RULES = Object.freeze({
  year: { label: 'Ano', groups: ['2025','2026','Duplicados'] },
  place: { label: 'Local', groups: ['Porto','Aveiro','Duplicados'] },
})
export const initialPhoto = () => ({ rule: 'year', stage: 'idle' })

// Dry-run determinístico; só a primeira ocorrência de cada fingerprint é considerada original.
export function makePhotoPlan(rule, photos = PHOTOS) {
  const validRule = Object.hasOwn(RULES, rule) ? rule : 'year'
  const seen = new Set()
  const rows = photos.map(photo => {
    const duplicate = seen.has(photo.fingerprint)
    seen.add(photo.fingerprint)
    return { id: photo.id, name: photo.name, duplicate, destination: duplicate ? 'Duplicados' : photo[validRule] }
  })
  const groups = RULES[validRule].groups.map(name => ({ name, count: rows.filter(row => row.destination === name).length }))
  return { rows, groups, duplicates: rows.filter(row => row.duplicate).length }
}
export function photoReducer(state, action) {
  switch (action.type) {
    case 'rule': return Object.hasOwn(RULES, action.rule) && action.rule !== state.rule ? { rule: action.rule, stage: 'idle' } : state
    case 'preview': return state.stage === 'idle' ? { ...state, stage: 'preview' } : state
    case 'execute': return state.stage === 'preview' ? { ...state, stage: 'organized' } : state
    case 'reset': return initialPhoto()
    default: return state
  }
}
