import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {PANEL,PANEL_SUBTITLES,createPanelTexture,createStationPanel,createPanelHousingGeometry} from '../src/features/experience3d/scene/createStationPanel.js'
import {STATIONS} from '../src/features/experience3d/data/stations.js'
import {createStationScan} from '../src/features/experience3d/effects/stationScan.js'
import {disposeScene} from '../src/features/experience3d/scene/createLabScene.js'
import {configureLabShadows} from '../src/features/experience3d/environment/configureLabShadows.js'

test('panel texture preserves aspect and draws both text lines with capped anisotropy',()=>{
 for(const station of STATIONS){
  const drawn=[]
  const ctx={createLinearGradient:()=>({addColorStop(){}}),fillRect(){},strokeRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},measureText:t=>({width:t.length*43}),fillText:t=>drawn.push(t)}
  const canvas={getContext:()=>ctx}
  const tex=createPanelTexture(station,16,()=>canvas)
  assert.equal(canvas.width,PANEL.textureWidth);assert.equal(canvas.height,PANEL.textureHeight)
  assert.ok(Math.abs(canvas.width/canvas.height-PANEL.faceWidth/PANEL.faceHeight)<.1)
  assert.equal(tex.anisotropy,8);assert.equal(tex.generateMipmaps,true);assert.equal(tex.colorSpace,THREE.SRGBColorSpace)
  assert.ok(drawn.includes(station.label.toUpperCase().split(' / ')[1]))
  assert.ok(drawn.includes(PANEL_SUBTITLES[station.projectId]))
  tex.dispose()
 }
})
test('bevel and face fit inside station front without crossing worktop',()=>{
 const scene=new THREE.Scene()
 const panel=createStationPanel(scene,STATIONS[0],{makeTexture:()=>new THREE.Texture()})
 scene.updateMatrixWorld(true)
 const bounds=new THREE.Box3().setFromObject(panel.root)
 assert.ok(bounds.min.y>=0&&bounds.max.y<.51)
 assert.ok(bounds.min.z>1&&bounds.max.z<1.46)
 assert.ok(bounds.max.x<1.885&&bounds.min.x> -1.885)
 const geom=createPanelHousingGeometry();geom.computeBoundingBox()
 assert.ok(geom.boundingBox.max.z<PANEL.faceZ)
 assert.ok(geom.attributes.position.count<500)
 geom.dispose();disposeScene(scene)
})
test('face is readable unlit, housing is physical and pickable, scan aligns to face',()=>{
 const scene=new THREE.Scene()
 const p=createStationPanel(scene,STATIONS[1],{makeTexture:()=>new THREE.Texture()})
 const scan=createStationScan(p.root,STATIONS[1].accent,p.scanPlacement)
 configureLabShadows(scene)
 assert.equal(p.housing.castShadow,true);assert.equal(p.housing.userData.ignorePicking,undefined)
 assert.equal(p.face.castShadow,false);assert.equal(p.face.material.toneMapped,false)
 assert.equal(p.screws.count,2);assert.equal(scan.mesh.parent,p.root)
 assert.ok(scan.mesh.position.z>p.face.position.z)
 assert.ok(scan.mesh.position.y+scan.mesh.geometry.parameters.height/2<PANEL.faceHeight/2)
 scan.update(.5,{active:true});assert.equal(scan.mesh.visible,true)
 disposeScene(scene)
})
test('all three panel textures and geometries disposed once',()=>{
 const scene=new THREE.Scene(),counts=new Map()
 for(const station of STATIONS){
  const panel=createStationPanel(scene,station,{makeTexture:()=>new THREE.Texture()})
  for(const r of [panel.face.material.map,panel.housing.geometry,panel.face.geometry,panel.screws.geometry]){
   counts.set(r,0);r.addEventListener('dispose',()=>counts.set(r,counts.get(r)+1))
  }
 }
 disposeScene(scene);for(const n of counts.values())assert.equal(n,1)
})
