import * as THREE from 'three'
import { box, material, instancedBoxes } from '../scene/primitives.js'
import { getLabLook } from '../data/labLook.js'
import { createLabLighting } from './createLabLighting.js'
import { LAB_DIMENSIONS as D } from '../data/labDimensions.js'
import { createLabArchitecture } from './createLabArchitecture.js'
import { createLabFloor } from './createLabFloor.js'
import { createLabMaterials } from './createLabMaterials.js'
import { createLabBackground } from './createLabBackground.js'
import { createLabSignage } from './createLabSignage.js'

export function createLabEnvironment(scene) {
  const finishes=createLabMaterials()
  const {metal,top,trim,edge}=finishes
  const accent = new THREE.MeshBasicMaterial({ color: 0xb49bfa })
  const floor=createLabFloor(scene)
  const architecture=createLabArchitecture(scene)
  const background=createLabBackground(scene)
  const signage=createLabSignage(scene)
  // Bancada contínua: comprimento X, altura Y, profundidade Z.
  const worktop=box(scene, D.bench.width, D.bench.height, D.bench.depth, 0, D.bench.y, 0, top)
  worktop.name='lab-worktop'
  box(scene, 13.45, 0.22, 3.60, 0, 0.88, 0, trim)
  // Friso metálico e travessas: reforçam a leitura da bancada sem alterar as poses.
  // Cantos aparentes por frisos finos: volume sem tesselação excessiva.
  const edging=instancedBoxes(scene,[
    [13.30,.055,.065,0,1.17,1.79],
    [13.30,.028,.045,0,1.237,1.785],
    [.045,.028,3.52,-6.69,1.237,0],
    [.045,.028,3.52,6.69,1.237,0],
  ],edge)
  edging.name='lab-bench-edging'
  const xs=[-6.25,0,6.25]
  const feet=instancedBoxes(scene,xs.flatMap(x=>[-1.34,1.34].map(z=>[.38,.08,.38,x,.04,z])),trim)
  feet.name='lab-bench-feet'
  // 6 pés, 6 pernas, 3 travessas e uma barra agrupados por material.
  const frame=instancedBoxes(scene,[
    [12.35,.13,.13,0,.28,-1.32],
    ...xs.flatMap(x=>[
      ...[-1.34,1.34].map(z=>[.20,.88,.20,x,.44,z]),
      [.16,.13,2.78,x,.27,0],
    ]),
  ],metal)
  frame.name='lab-bench-frame'
  box(scene, 12.6, 0.055, 0.055, 0, 0.89, 1.83, accent)
  // Faixa frontal: marca o futuro corredor da câmara, não constitui integração entre aplicações.
  const track = material(0x53476b, 0.8)
  box(scene, 12.8, 0.016, 0.07, 0, 0.014, 3.05, track)
  const markerX=[-4.25,0,4.25]
  instancedBoxes(scene,markerX.map(x=>[.24,.022,.24,x,.02,3.05]),accent)
  // Marcas de escala no chão: orientação discreta, não uma ligação de dados.
  instancedBoxes(scene,[
    ...markerX.map(x=>[.68,.018,.035,x,.011,2.85]),
    ...Array.from({length:13},(_,i)=>[.035,.018,i%4===0?.25:.12,-6+i,.011,3.35]),
  ],track)
  const lighting=createLabLighting(scene)
  function setTheme(theme) {
    const look=getLabLook(theme)
    scene.background = new THREE.Color(look.background)
    scene.fog = new THREE.Fog(look.background, 22, 48)
    floor.setTheme(look)
    architecture.setTheme(look)
    background.setTheme(look)
    signage.setTheme(look)
    finishes.setTheme(look)
    lighting.setTheme(look)
  }
  function setQuality(level){lighting.setQuality(level);finishes.setQuality(level);floor.setQuality(level);background.setQuality(level)}
  return { setTheme, setShadowSize:lighting.setShadowSize, setQuality }
}
