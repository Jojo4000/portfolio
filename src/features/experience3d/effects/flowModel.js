import { makePhotoPlan } from '../demos/photoModel.js'
import { EDGES } from '../demos/portfolioModel.js'

// Coordenadas locais do grupo da estação (mesma referência que os objetos).
// São sinais conceptuais: não constituem tráfego de rede ou transferência de ficheiros real.
const photoSource = [-0.82, 0.95, 0.76]
const stockDisplay = [0, 1.99, 0.59]
const modules = { data:[0.63,0.60,0.35], services:[1.38,0.88,0.35], ui:[1.02,1.50,0.35] }
export function getFlowPaths(id, previous, next) {
  if (!previous || previous === next) return []
  if (id === 'photo-organizer') {
    if (previous.stage === next.stage || !['preview','organized'].includes(next.stage)) return []
    return makePhotoPlan(next.rule).groups.flatMap((entry,i)=> entry.count ? [{
      from:photoSource, to:[0.26+i*0.57,0.91,0.65],
      color:i===2?0xf06b75:0xf0ac66, count:entry.count,
    }] : [])
  }
  if (id === 'gias') {
    const delta=next.quantity-previous.quantity
    if (!delta || !next.movements.length) return []
    const slot=Math.max(0,Math.max(next.quantity,previous.quantity)-1)
    const crate=[-0.89+(slot%3)*0.86,slot<3?0.43:1.26,0.60]
    return [{from:delta>0?stockDisplay:crate,to:delta>0?crate:stockDisplay,color:delta>0?0xa7e8ba:0xffb36b,count:Math.min(6,Math.abs(delta))}]
  }
  if (id === 'portfolio' && next.module && previous.module!==next.module) {
    return EDGES.filter(edge=>edge.includes(next.module)).map(([a,b])=>({from:modules[a],to:modules[b],color:0xbca3ff,count:3}))
  }
  return []
}
