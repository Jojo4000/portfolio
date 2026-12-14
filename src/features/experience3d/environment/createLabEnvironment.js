import * as THREE from 'three'
import { box, material } from '../scene/primitives.js'

export function createLabEnvironment(scene) {
  const floor = material(0x1b2331, 0.95)
  const metal = material(0x394353, 0.53, 0.35)
  const top = material(0x677282, 0.63, 0.13)
  const trim = material(0x141b28, 0.72, 0.22)
  const accent = new THREE.MeshBasicMaterial({ color: 0xb49bfa })
  box(scene, 42, 0.12, 30, 0, -0.07, 0, floor)
  const grid = new THREE.GridHelper(40, 40, 0x465167, 0x303b4e)
  grid.position.y = 0.005
  scene.add(grid)
  // Bancada contínua: comprimento X, altura Y, profundidade Z.
  box(scene, 13.4, 0.28, 3.55, 0, 1.12, 0, top)
  box(scene, 13.45, 0.22, 3.60, 0, 0.88, 0, trim)
  for (const x of [-6.25, 0, 6.25]) {
    for (const z of [-1.34, 1.34]) box(scene, 0.20, 0.88, 0.20, x, 0.44, z, metal)
    box(scene, 0.16, 0.13, 2.78, x, 0.27, 0, metal)
  }
  box(scene, 12.6, 0.055, 0.055, 0, 0.89, 1.83, accent)
  // Faixa frontal: marca o futuro corredor da câmara, não constitui integração entre aplicações.
  const track = material(0x53476b, 0.8)
  box(scene, 12.8, 0.016, 0.07, 0, 0.014, 3.05, track)
  for (const x of [-4.25, 0, 4.25]) box(scene, 0.24, 0.022, 0.24, x, 0.02, 3.05, accent)
  const hemi = new THREE.HemisphereLight(0xe4eaff, 0x77717f, 2.0)
  const key = new THREE.DirectionalLight(0xffe6c6, 3.1)
  key.position.set(-5, 9, 6)
  const fill = new THREE.DirectionalLight(0x9fafff, 1.45)
  fill.position.set(6, 5, -4)
  scene.add(hemi, key, fill)
  function setTheme(theme) {
    const light = theme === 'light'
    scene.background = new THREE.Color(light ? 0xcdd5e2 : 0x111722)
    scene.fog = new THREE.Fog(light ? 0xcdd5e2 : 0x111722, 22, 48)
    floor.color.setHex(light ? 0xa9b3c2 : 0x1b2331)
    top.color.setHex(light ? 0xc6ceda : 0x677282)
    grid.material.color.setHex(light ? 0x8996a9 : 0x394559)
    grid.material.opacity = light ? 0.42 : 0.58
    grid.material.transparent = true
  }
  return { setTheme }
}
