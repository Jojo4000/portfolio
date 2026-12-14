import { box, group, material, dynamicLabel, label } from '../scene/primitives.js'
import { STOCK_CAPACITY, stockStatus, initialStock } from '../demos/stockModel.js'

export function createGias(parent) {
  const frame = material(0x39485c, 0.48, 0.25), shelf = material(0x8894a8), carton = material(0xd5a36d), tape = material(0xeee0bb)
  for (const x of [-1.38, 1.38]) for (const z of [-0.56, 0.56]) box(parent, 0.12, 1.86, 0.12, x, 0.96, z, frame)
  for (const y of [0.12, 0.96, 1.80]) box(parent, 2.88, 0.10, 1.25, 0, y, 0, shelf)
  // Pré-alocação de seis caixas. A quantidade controla visibility, não a criação de recursos.
  const crates = Array.from({length:STOCK_CAPACITY},(_,i)=>{
    const node=group(parent, -0.89+(i%3)*0.86, i<3?0.43:1.26, 0.1)
    box(node,0.68,0.52,0.72,0,0,0,carton)
    box(node,0.14,0.015,0.72,0,0.27,0,tape)
    box(node,0.14,0.27,0.015,0,0.12,0.37,tape)
    box(node,0.21,0.13,0.012,-0.18,-0.10,0.37,tape)
    label(node,'SKU '+String(i+1).padStart(2,'0'),-0.18,-0.10,0.378,0.19,0.075,'#34312d')
    return node
  })
  for(const y of [0.12,0.96])box(parent,2.78,0.065,0.035,0,y,0.64,frame)
  const display=material(0x20283a)
  box(parent,1.53,0.34,0.13,0,1.99,0.48,display)
  const counter=dynamicLabel(parent,'',0,1.99,0.55,1.43,0.29)
  function setState(state){
    crates.forEach((node,i)=>{node.visible=i<state.quantity})
    const status=stockStatus(state.quantity)
    const color=status==='empty'?'#ff8b91':status==='low'?'#ffd27a':'#a7e8ba'
    counter.setText(String(state.quantity).padStart(2,'0')+' / '+(status==='empty'?'ZERO':status==='low'?'LOW':'OK'),color)
    display.emissive.setHex(status==='empty'?0x661721:status==='low'?0x523400:0x0d3021)
  }
  setState(initialStock())
  return { setState }
}
