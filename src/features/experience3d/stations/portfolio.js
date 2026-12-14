import * as THREE from 'three'
import { box, material, group, label, instancedBoxes } from '../scene/primitives.js'
import { MODULES, EDGES, relatedModules, initialPortfolio } from '../demos/portfolioModel.js'
export function createPortfolio(parent) {
  const frame = material(0x3e4659, 0.5, 0.2), screen = material(0x171b31), violet = new THREE.MeshBasicMaterial({ color: 0xbba5ff }), blue = new THREE.MeshBasicMaterial({color:0x79c6d5})
  box(parent, 1.89, 0.10, 0.78, -0.42, 0.08, 0.08, frame)
  box(parent, 0.19, 0.48, 0.19, -0.42, 0.37, -0.18, frame)
  box(parent, 1.95, 1.19, 0.18, -0.42, 1.14, -0.18, frame)
  box(parent, 1.77, 1.00, 0.02, -0.42, 1.14, -0.078, screen)
  label(parent,'DEVELOPER / LAB',-0.42,1.55,-0.060,1.55,0.10,'#c9b8ff')
  box(parent,0.045,0.045,0.014,0.43,0.66,-0.065,blue)
  for (const [i, length] of [0.61,0.42,0.55,0.28,0.53].entries()) {
    box(parent, length, 0.035, 0.012, -1.12 + length / 2, 1.36 - i * 0.13, -0.06, i % 2 ? blue : violet)
  }
  // Teclado inclinado, em radianos no eixo X, e teclas simplificadas.
  const keyboard = group(parent, -0.42, 0.15, 0.79); keyboard.rotation.x = -0.08
  box(keyboard, 1.62, 0.10, 0.49, 0, 0, 0, frame)
  instancedBoxes(keyboard,Array.from({length:30},(_,i)=>[0.11,0.025,0.10,-0.65+(i%10)*0.145,0.065,-0.15+Math.floor(i/10)*0.145]),screen)
  const positions = [[0.63,0.60,0.35],[1.38,0.88,0.35],[1.02,1.50,0.35]]
  const nodes = MODULES.map((module,i)=>{
    const node=group(parent,...positions[i])
    node.userData.demoModule=module.id
    const surface=new THREE.MeshBasicMaterial({color:0xbba5ff})
    box(node,0.44,0.38,0.34,0,0,0,surface)
    label(node,module.label,0,0,0.18,0.43,0.17,'#171b31')
    return {id:module.id,node,surface}
  })
  const edges=EDGES.map(([a,b])=>{
    const points=[a,b].map(id=>new THREE.Vector3(...positions[MODULES.findIndex(module=>module.id===id)]))
    // Cilindro entre dois vetores: espessura em unidades do mundo, não em píxeis.
    const delta=points[1].clone().sub(points[0])
    const edge=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,delta.length(),8),new THREE.MeshBasicMaterial({color:0x9ca5fc}))
    edge.position.copy(points[0]).addScaledVector(delta,0.5)
    edge.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize())
    edge.userData.ignorePicking=true
    parent.add(edge)
    return {a,b,edge}
  })
  function setState(state){
    const connected=relatedModules(state.module)
    nodes.forEach(({id,node,surface})=>{
      const active=state.module===id
      node.scale.setScalar(active?1.14:1)
      surface.color.setHex(active?0xf0ac66:!state.module||connected.includes(id)?0xbba5ff:0x62677b)
    })
    edges.forEach(({a,b,edge})=>edge.material.color.setHex(!state.module||[a,b].includes(state.module)?0xf0ac66:0x45495b))
  }
  setState(initialPortfolio())
  return {setState}
}
