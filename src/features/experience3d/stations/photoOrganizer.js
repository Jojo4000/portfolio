import * as THREE from 'three'
import { box, group, material, dynamicLabel } from '../scene/primitives.js'
import { PHOTOS, makePhotoPlan, initialPhoto } from '../demos/photoModel.js'

const DURATION = 0.9 // segundos por fotografia
const LIFT = 0.48 // arco vertical em unidades do mundo
function photograph(parent, photo) {
  const card = group(parent)
  const border = material(0xf0e9dd)
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 192
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível para as fotografias.')
  ctx.fillStyle = photo.sky; ctx.fillRect(0, 0, 256, 192)
  ctx.fillStyle = '#f9d79b'; ctx.beginPath(); ctx.arc(196, 44, 18, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = photo.mountain; ctx.beginPath(); ctx.moveTo(0, 192); ctx.lineTo(67, 63); ctx.lineTo(126, 152); ctx.lineTo(190, 90); ctx.lineTo(256, 192); ctx.fill()
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace
  box(card, 0.57, 0.46, 0.045, 0, 0, 0, border)
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.49, 0.35), new THREE.MeshBasicMaterial({ map: texture }))
  face.position.set(0, 0.018, 0.025); card.add(face)
  // Pequeno ID legível no rebordo, sem alterar a regra de organização.
  const caption=dynamicLabel(card,photo.id,0,-0.195,0.026,0.36,0.065,'#343c4a')
  caption.mesh.userData.ignorePicking=true
  return { card, border }
}
const initialPose = index => ({
  position: new THREE.Vector3(-1.30 + (index % 2)*0.55, 0.48 + Math.floor(index/2)*0.17, 0.72 - Math.floor(index/2)*0.37),
  angle: [-0.17,0.12,0.18,-0.13,0.06,-0.08][index],
})
export function createPhotoOrganizer(parent) {
  const tray = material(0x344354), tabs = material(0xf2bd77)
  box(parent, 1.56, 0.12, 1.46, -0.82, 0.10, 0.20, tray)
  box(parent, 1.56, 0.24, 0.09, -0.82, 0.24, 0.90, tray)
  box(parent, 0.09, 0.24, 1.46, -1.56, 0.24, 0.20, tray)
  box(parent, 0.09, 0.24, 1.46, -0.08, 0.24, 0.20, tray)
  const cards = PHOTOS.map((photo,i) => {
    const item = photograph(parent,photo), pose = initialPose(i)
    item.card.position.copy(pose.position); item.card.rotation.z = pose.angle
    return { ...item, id: photo.id, home: pose, target: pose, motion: null }
  })
  const folders = []
  // As três pastas ficam lado a lado: destinos visíveis, sem ocultar as fotografias.
  for (let i=0;i<3;i++) {
    const x = 0.26+i*0.57
    const base = material(i===2 ? 0x9b5054 : 0xde9b50)
    const panel = box(parent, 0.54, 0.61, 0.10, x, 0.38, -0.30, base)
    box(parent, 0.23, 0.12, 0.10, x-0.10, 0.73, -0.30, i===2 ? base : tabs)
    box(parent, 0.54, 0.10, 1.18, x, 0.12, 0.20, tray)
    box(parent,0.53,0.19,0.045,x,0.21,0.78,tray)
    const title = dynamicLabel(parent, '', x, 0.21, 0.805, 0.50, 0.13)
    folders.push({ x, panel, title })
  }
  let state
  function setState(next) {
    if (state === next) return
    state = next
    const plan = makePhotoPlan(next.rule)
    const slots = new Map()
    folders.forEach((folder,i)=>{
      const entry=plan.groups[i]
      folder.title.setText(next.stage==='idle' ? entry.name : entry.name+' '+entry.count)
      folder.panel.material.emissive.setHex(next.stage==='preview' ? (i===2?0x401015:0x49310a) : 0)
    })
    cards.forEach((item,i)=>{
      const row = plan.rows.find(row=>row.id===item.id)
      item.border.color.setHex(next.stage!=='idle' && row.duplicate ? 0xf06b75 : 0xf0e9dd)
      let destination=item.home
      if(next.stage==='organized'){
        const folderIndex=plan.groups.findIndex(entry=>entry.name===row.destination)
        const slot=slots.get(folderIndex)??0
        slots.set(folderIndex,slot+1)
        destination={position:new THREE.Vector3(folders[folderIndex].x,0.52+slot*0.24,0.35-slot*0.11),angle:0}
      }
      item.target=destination
      // Partir da pose real permite interromper uma organização com reset sem saltos.
      if(item.card.position.distanceTo(destination.position)<1e-8 && Math.abs(item.card.rotation.z-destination.angle)<1e-8){item.motion=null;return}
      item.motion={ from:item.card.position.clone(), angle:item.card.rotation.z, elapsed: -i*0.09 }
    })
  }
  function update(dt,{paused=false,reduced=false}={}){
    for(const item of cards){
      if(!item.motion)continue
      const m=item.motion
      if(reduced){item.card.position.copy(item.target.position);item.card.rotation.z=item.target.angle;item.motion=null;continue}
      if(paused)continue
      m.elapsed+=dt
      const t=Math.max(0,Math.min(1,m.elapsed/DURATION))
      const u=t*t*(3-2*t)
      item.card.position.lerpVectors(m.from,item.target.position,u)
      item.card.position.y+=LIFT*Math.sin(Math.PI*u)
      item.card.rotation.z=THREE.MathUtils.lerp(m.angle,item.target.angle,u)
      if(t>=1)item.motion=null
    }
  }
  setState(initialPhoto())
  return { setState, update, get moving(){return cards.some(item=>item.motion!==null)} }
}
