import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {createSurfaceTexture,createLabMaterials,createFloorFinish,SURFACE_SIZE,FINISHES} from '../src/features/experience3d/environment/createLabMaterials.js'
import {createLabEnvironment} from '../src/features/experience3d/environment/createLabEnvironment.js'
import {configureLabShadows} from '../src/features/experience3d/environment/configureLabShadows.js'
import {disposeScene} from '../src/features/experience3d/scene/createLabScene.js'
import {LAB_DIMENSIONS as D} from '../src/features/experience3d/data/labDimensions.js'
import {getLabLook} from '../src/features/experience3d/data/labLook.js'

test('procedural textures deterministic, bounded, and correct data color space',()=>{
 for(const kind of ['brushed','composite','floor']){
  const a=createSurfaceTexture(kind),b=createSurfaceTexture(kind)
  assert.equal(a.image.data.length,SURFACE_SIZE**2*4)
  assert.deepEqual(a.image.data,b.image.data)
  assert.equal(a.wrapS,THREE.RepeatWrapping)
  assert.equal(a.generateMipmaps,true)
  assert.equal(a.colorSpace,kind==='floor'?THREE.SRGBColorSpace:THREE.NoColorSpace)
  const values=new Set()
  for(let i=0;i<a.image.data.length;i+=4){values.add(a.image.data[i]);assert.equal(a.image.data[i+3],255)}
  assert.ok(values.size>10)
  a.dispose();b.dispose()
 }
})
test('materials maintain bounded PBR properties and theme references',()=>{
 const scene=new THREE.Scene(),m=createLabMaterials()
 for(const key of ['metal','top','trim','edge']){
  const mat=m[key]
  scene.add(new THREE.Mesh(new THREE.BoxGeometry(),mat))
  assert.equal(mat.roughness,FINISHES[key].roughness)
  assert.equal(mat.metalness,FINISHES[key].metalness)
  assert.ok(mat.roughness>=0&&mat.roughness<=1&&mat.metalness>=0&&mat.metalness<=1)
 }
 const map=m.top.roughnessMap
 m.setTheme(getLabLook('light'))
 assert.equal(m.top.color.getHex(),getLabLook('light').top)
 assert.equal(m.edge.color.getHex(),getLabLook('light').benchEdge)
 assert.equal(m.top.roughnessMap,map)
 disposeScene(scene)
})
test('profiles disable and reuse textures rather than allocate new resources',()=>{
 const scene=new THREE.Scene(),m=createLabMaterials(),floor=createFloorFinish()
 for(const mat of [m.metal,m.top,m.trim,m.edge,floor.material])scene.add(new THREE.Mesh(new THREE.BoxGeometry(),mat))
 const brush=m.metal.roughnessMap,composite=m.top.roughnessMap,grain=floor.material.map
 for(const level of ['low','balanced','high','low','high']){
  m.setQuality(level);floor.setQuality(level)
  assert.equal(m.top.roughnessMap,level==='low'?null:composite)
  assert.equal(m.metal.roughnessMap,level==='high'?brush:null)
  assert.equal(floor.material.map,level==='high'?grain:null)
 }
 disposeScene(scene)
})
test('inactive textures are also disposed once, including low quality teardown',()=>{
 const scene=new THREE.Scene(),env=createLabEnvironment(scene)
 env.setQuality('low')
 const textures=new Set()
 scene.traverse(n=>{for(const t of n.material?.userData?.ownedTextures??[])textures.add(t)})
 assert.equal(textures.size,3)
 const counts=new Map()
 for(const t of textures){counts.set(t,0);t.addEventListener('dispose',()=>counts.set(t,counts.get(t)+1))}
 disposeScene(scene)
 for(const n of counts.values())assert.equal(n,1)
})
test('bench dimensions and shadows preserved while structural batches reduce mesh count',()=>{
 const scene=new THREE.Scene(),env=createLabEnvironment(scene)
 env.setTheme('dark');configureLabShadows(scene)
 const top=scene.getObjectByName('lab-worktop')
 assert.equal(top.geometry.parameters.width,D.bench.width)
 assert.equal(top.geometry.parameters.depth,D.bench.depth)
 assert.ok(Math.abs(top.position.y+top.geometry.parameters.height/2-1.26)<1e-9)
 for(const [name,count] of [['lab-bench-feet',6],['lab-bench-frame',10],['lab-bench-edging',4]]){
  const mesh=scene.getObjectByName(name)
  assert.equal(mesh.isInstancedMesh,true)
  assert.equal(mesh.count,count);assert.equal(mesh.castShadow,true)
 }
 const ground=scene.getObjectByName('lab-floor')
 assert.equal(ground.receiveShadow,true);assert.equal(ground.castShadow,false)
 disposeScene(scene)
})
