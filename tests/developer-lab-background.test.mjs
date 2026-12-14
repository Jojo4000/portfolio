import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {createSignAtlas,createLabSignage,SIGN_ZONES} from '../src/features/experience3d/environment/createLabSignage.js'
import {createLabBackground} from '../src/features/experience3d/environment/createLabBackground.js'
import {createLabEnvironment} from '../src/features/experience3d/environment/createLabEnvironment.js'
import {configureLabShadows} from '../src/features/experience3d/environment/configureLabShadows.js'
import {disposeScene} from '../src/features/experience3d/scene/createLabScene.js'
import {getLabLook} from '../src/features/experience3d/data/labLook.js'
import {getFramedPose} from '../src/features/experience3d/navigation/cameraController.js'
import {STATIONS} from '../src/features/experience3d/data/stations.js'

test('one deterministic sign atlas contains four nonempty disjoint regions',()=>{
 const a=createSignAtlas(),b=createSignAtlas()
 assert.equal(a.texture.image.width,512);assert.equal(a.texture.image.height,128)
 assert.deepEqual(a.texture.image.data,b.texture.image.data)
 assert.equal(a.regions.length,4)
 const {data,width,height}=a.texture.image
 for(const [i,r] of a.regions.entries()){
  let opaque=0
  for(let y=r.v0*height;y<r.v1*height;y++)for(let x=r.u0*width;x<r.u1*width;x++)if(data[(y*width+x)*4+3])opaque++
  assert.ok(opaque>100)
  for(const other of a.regions.slice(i+1))assert.ok(r.v0>=other.v1||r.v1<=other.v0)
 }
 a.texture.dispose();b.texture.dispose()
})
test('signs align with station X coordinates and share one texture and material',()=>{
 const scene=new THREE.Scene(),{root,labels}=createLabSignage(scene)
 assert.equal(labels.length,4);assert.equal(root.children.length,5)
 assert.equal(labels[0].name,'lab-title')
 labels.slice(1).forEach((label,i)=>{
  assert.equal(label.position.x,SIGN_ZONES[i].x)
  assert.equal(label.name,'lab-sign-'+STATIONS[i].projectId)
  assert.equal(label.material,labels[0].material)
 })
 disposeScene(scene)
})
test('background detail switches without reallocating nodes or changing silhouettes',()=>{
 const scene=new THREE.Scene(),env=createLabEnvironment(scene)
 const root=scene.getObjectByName('lab-background'),children=[...root.children]
 for(const level of ['low','balanced','high','low']){
  env.setQuality(level)
  assert.equal(root.getObjectByName('lab-rack-shells').visible,true)
  assert.equal(root.getObjectByName('lab-rack-faces').visible,level!=='low')
  assert.equal(root.getObjectByName('lab-wall-diagrams').visible,level!=='low')
  assert.equal(root.getObjectByName('lab-rack-leds').visible,level==='high')
  assert.equal(root.getObjectByName('lab-wall-ribs').visible,level==='high')
  assert.deepEqual(root.children,children)
 }
 disposeScene(scene)
})
test('rear details do not intercept camera sightlines or introduce shadows or picking',()=>{
 const scene=new THREE.Scene(),sign=createLabSignage(scene),bg=createLabBackground(scene)
 configureLabShadows(scene);scene.updateMatrixWorld(true)
 const ray=new THREE.Raycaster()
 for(const root of [sign.root,bg.root]){
  assert.ok(new THREE.Box3().setFromObject(root).max.z<-3)
  root.traverse(n=>{assert.equal(n.userData.ignorePicking,true);if(n.isMesh)assert.equal(n.castShadow,false)})
  for(const aspect of [.4,.8,1.6,2.75,3]){
   for(const id of [null,...STATIONS.map(s=>s.projectId)]){
    const pose=getFramedPose(id,aspect)
    const delta=pose.target.clone().sub(pose.position)
    ray.set(pose.position,delta.clone().normalize());ray.far=delta.length()-.01
    assert.equal(ray.intersectObject(root,true).length,0)
   }
  }
 }
 disposeScene(scene)
})
test('theme changes existing signage and racks, shared atlas released once',()=>{
 const scene=new THREE.Scene(),sign=createLabSignage(scene),bg=createLabBackground(scene)
 const mat=sign.labels[0].material,texture=mat.map
 let disposed=0;texture.addEventListener('dispose',()=>disposed++)
 sign.setTheme(getLabLook('light'));bg.setTheme(getLabLook('light'))
 assert.equal(mat.color.getHex(),getLabLook('light').signText)
 assert.equal(bg.root.getObjectByName('lab-rack-shells').material.color.getHex(),getLabLook('light').rackShell)
 assert.equal(sign.labels[3].material.map,texture)
 disposeScene(scene);assert.equal(disposed,1)
})
