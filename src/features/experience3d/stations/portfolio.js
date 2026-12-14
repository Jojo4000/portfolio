import * as THREE from 'three'
import { box, material, group } from '../scene/primitives.js'
export function createPortfolio(parent) {
  const frame = material(0x3e4659, 0.5, 0.2), screen = material(0x171b31), violet = new THREE.MeshBasicMaterial({ color: 0xbba5ff }), blue = new THREE.MeshBasicMaterial({color:0x79c6d5})
  box(parent, 1.89, 0.10, 0.78, -0.42, 0.08, 0.08, frame)
  box(parent, 0.19, 0.48, 0.19, -0.42, 0.37, -0.18, frame)
  box(parent, 1.95, 1.19, 0.18, -0.42, 1.14, -0.18, frame)
  box(parent, 1.77, 1.00, 0.02, -0.42, 1.14, -0.078, screen)
  for (const [i, length] of [0.61,0.42,0.55,0.28,0.53].entries()) {
    box(parent, length, 0.035, 0.012, -1.12 + length / 2, 1.47 - i * 0.13, -0.06, i % 2 ? blue : violet)
  }
  // Teclado inclinado, em radianos no eixo X, e teclas simplificadas.
  const keyboard = group(parent, -0.42, 0.15, 0.79); keyboard.rotation.x = -0.08
  box(keyboard, 1.62, 0.10, 0.49, 0, 0, 0, frame)
  for (let row=0; row<3; row++) for(let col=0; col<10; col++) box(keyboard, 0.11, 0.025, 0.10, -0.65+col*0.145, 0.065, -0.15+row*0.145, screen)
  const nodes = [[0.65,0.56,0.35],[1.38,0.88,0.35],[1.03,1.52,0.35]]
  for (const p of nodes) box(parent,0.31,0.31,0.31,...p,violet)
  const vertices = [nodes[0],nodes[1],nodes[1],nodes[2],nodes[2],nodes[0]].map(p=>new THREE.Vector3(...p))
  const graph = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(vertices),new THREE.LineBasicMaterial({color:0x9ca5fc}))
  parent.add(graph)
}
