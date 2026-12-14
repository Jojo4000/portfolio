import * as THREE from 'three'
import { box, group, material } from '../scene/primitives.js'

function photograph(parent, x, y, z, angle, sky, mountain) {
  const card = group(parent, x, y, z)
  // Rotação no eixo Z, em radianos; cria a impressão de cartões desalinhados.
  card.rotation.z = angle
  const border = material(0xf0e9dd)
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 192
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível para as fotografias.')
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 256, 192)
  ctx.fillStyle = '#f9d79b'; ctx.beginPath(); ctx.arc(196, 44, 18, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = mountain; ctx.beginPath(); ctx.moveTo(0, 192); ctx.lineTo(67, 63); ctx.lineTo(126, 152); ctx.lineTo(190, 90); ctx.lineTo(256, 192); ctx.fill()
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace
  box(card, 0.87, 0.68, 0.045, 0, 0, 0, border)
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.54), new THREE.MeshBasicMaterial({ map: texture }))
  face.position.set(0, 0.026, 0.025); card.add(face)
}
export function createPhotoOrganizer(parent) {
  const tray = material(0x344354), folder = material(0xde9b50), tabs = material(0xf2bd77)
  box(parent, 1.56, 0.12, 1.46, -0.82, 0.10, 0.20, tray)
  box(parent, 1.56, 0.24, 0.09, -0.82, 0.24, 0.90, tray)
  box(parent, 0.09, 0.24, 1.46, -1.56, 0.24, 0.20, tray)
  box(parent, 0.09, 0.24, 1.46, -0.08, 0.24, 0.20, tray)
  photograph(parent, -1.08, 0.53, 0.10, -0.22, '#9bbecf', '#456e76')
  photograph(parent, -0.73, 0.58, 0.20, 0.14, '#eab48c', '#805a72')
  photograph(parent, -0.48, 0.50, 0.52, -0.13, '#adc2ae', '#4b7061')
  // Pastas verticais: abas são volumes reais, não texto sobreposto à página.
  for (let i = 0; i < 3; i++) {
    const z = -0.40 + i * 0.48
    box(parent, 1.15, 0.76, 0.10, 0.86, 0.45, z, folder)
    box(parent, 0.42, 0.16, 0.10, 0.55, 0.91, z, tabs)
    box(parent, 0.76, 0.055, 0.06, 0.86, 0.47, z + 0.07, tabs)
  }
  box(parent, 1.35, 0.10, 1.52, 0.86, 0.08, 0.08, tray)
}
