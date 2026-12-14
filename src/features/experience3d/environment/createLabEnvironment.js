import * as THREE from 'three'
import { box, material, instancedBoxes } from '../scene/primitives.js'
import { getLabLook, SHADOW } from '../data/labLook.js'

export function createLabEnvironment(scene) {
  const floor = material(0x1b2331, 0.95)
  const metal = material(0x394353, 0.53, 0.35)
  const top = material(0x677282, 0.63, 0.13)
  const trim = material(0x141b28, 0.72, 0.22)
  const accent = new THREE.MeshBasicMaterial({ color: 0xb49bfa })
  const ground = box(scene, 42, 0.12, 30, 0, -0.07, 0, floor)
  ground.receiveShadow = true; ground.userData.noCastShadow = true
  const grid = new THREE.GridHelper(40, 40, 0x465167, 0x303b4e)
  grid.position.y = 0.005
  scene.add(grid)
  // Bancada contínua: comprimento X, altura Y, profundidade Z.
  box(scene, 13.4, 0.28, 3.55, 0, 1.12, 0, top)
  box(scene, 13.45, 0.22, 3.60, 0, 0.88, 0, trim)
  // Friso metálico e travessas: reforçam a leitura da bancada sem alterar as poses.
  box(scene, 13.30, 0.055, 0.065, 0, 1.17, 1.79, metal)
  box(scene, 12.35, 0.13, 0.13, 0, 0.28, -1.32, metal)
  for(const x of [-6.25,0,6.25]) for(const z of [-1.34,1.34]) box(scene,0.38,0.08,0.38,x,0.04,z,trim)
  for (const x of [-6.25, 0, 6.25]) {
    for (const z of [-1.34, 1.34]) box(scene, 0.20, 0.88, 0.20, x, 0.44, z, metal)
    box(scene, 0.16, 0.13, 2.78, x, 0.27, 0, metal)
  }
  box(scene, 12.6, 0.055, 0.055, 0, 0.89, 1.83, accent)
  // Faixa frontal: marca o futuro corredor da câmara, não constitui integração entre aplicações.
  const track = material(0x53476b, 0.8)
  box(scene, 12.8, 0.016, 0.07, 0, 0.014, 3.05, track)
  for (const x of [-4.25, 0, 4.25]) {
    box(scene, 0.24, 0.022, 0.24, x, 0.02, 3.05, accent)
    box(scene, 0.68, 0.018, 0.035, x, 0.011, 2.85, track)
  }
  // Marcas de escala no chão: orientação discreta, não uma ligação de dados.
  instancedBoxes(scene,Array.from({length:13},(_,i)=>[0.035,0.018,i%4===0?0.25:0.12,-6+i,0.011,3.35]),track)
  const hemi = new THREE.HemisphereLight(0xe4eaff, 0x77717f, 2.0)
  const key = new THREE.DirectionalLight(0xffe6c6, 3.1)
  key.position.set(-5, 9, 6)
  // Shadow map ortográfica: apenas a luz principal projeta sombras.
  key.castShadow = true
  key.shadow.mapSize.set(SHADOW.size,SHADOW.size)
  Object.assign(key.shadow.camera,{left:SHADOW.left,right:SHADOW.right,top:SHADOW.top,bottom:SHADOW.bottom,near:SHADOW.near,far:SHADOW.far})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=SHADOW.bias
  key.shadow.normalBias=SHADOW.normalBias
  const fill = new THREE.DirectionalLight(0x9fafff, 1.45)
  fill.position.set(6, 5, -4)
  scene.add(hemi, key, fill)
  function setTheme(theme) {
    const look=getLabLook(theme)
    scene.background = new THREE.Color(look.background)
    scene.fog = new THREE.Fog(look.background, 22, 48)
    floor.color.setHex(look.floor)
    top.color.setHex(look.top)
    metal.color.setHex(look.metal)
    trim.color.setHex(look.trim)
    grid.material.color.setHex(look.grid)
    grid.material.opacity = look.gridOpacity
    hemi.intensity=look.hemisphere
    key.intensity=look.key
    fill.intensity=look.fill
    grid.material.transparent = true
  }
  function setShadowSize(size){
    key.castShadow=size>0
    if(size>0&&key.shadow.mapSize.x!==size){
      key.shadow.map?.dispose()
      key.shadow.map=null
      key.shadow.mapSize.set(size,size)
    }else if(!size&&key.shadow.map){
      key.shadow.map.dispose()
      key.shadow.map=null
    }
    key.shadow.needsUpdate=true
  }
  return { setTheme, setShadowSize }
}
