import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { LAB_DIMENSIONS as D } from '../src/features/experience3d/data/labDimensions.js'
import { createLabArchitecture } from '../src/features/experience3d/environment/createLabArchitecture.js'
import { createLabFloor } from '../src/features/experience3d/environment/createLabFloor.js'
import { createLabEnvironment } from '../src/features/experience3d/environment/createLabEnvironment.js'
import { getLabLook } from '../src/features/experience3d/data/labLook.js'
import { configureLabShadows } from '../src/features/experience3d/environment/configureLabShadows.js'
import { disposeScene } from '../src/features/experience3d/scene/createLabScene.js'
import { createCameraController, getFramedPose } from '../src/features/experience3d/navigation/cameraController.js'
import { STATIONS } from '../src/features/experience3d/data/stations.js'

test('architecture remains behind the bench and uses bounded instancing',()=>{
  const scene=new THREE.Scene(),{root}=createLabArchitecture(scene)
  scene.updateMatrixWorld(true)
  const bounds=new THREE.Box3().setFromObject(root)
  assert.ok(bounds.max.z<0)
  assert.ok(bounds.min.x>=-10.01&&bounds.max.x<=10.01)
  assert.ok(root.children.length<=8)
  const instances=root.children.filter(n=>n.isInstancedMesh)
  assert.equal(instances.length,6)
  assert.equal(instances.reduce((sum,n)=>sum+n.count,0),24)
  root.traverse(n=>{assert.equal(n.userData.ignorePicking,true);if(n.isMesh)assert.equal(n.userData.noCastShadow,true)})
  disposeScene(scene)
})
test('floor seams remain inside the ground and never cast shadows',()=>{
  const scene=new THREE.Scene(),floor=createLabFloor(scene)
  assert.equal(floor.ground.geometry.parameters.width,D.floor.width)
  assert.equal(floor.ground.geometry.parameters.depth,D.floor.depth)
  const positions=floor.seams.geometry.getAttribute('position')
  assert.ok(positions.count>0&&positions.count<100)
  for(let i=0;i<positions.count;i++){
    assert.ok(Math.abs(positions.getX(i))<=D.floor.width/2)
    assert.ok(Math.abs(positions.getZ(i))<=D.floor.depth/2)
    assert.ok(positions.getY(i)>D.floor.y+D.floor.height/2)
  }
  configureLabShadows(scene)
  assert.equal(floor.ground.receiveShadow,true)
  assert.equal(floor.ground.castShadow,false)
  disposeScene(scene)
})
test('all camera paths and sightlines to station targets avoid architecture',()=>{
  const scene=new THREE.Scene(),{root}=createLabArchitecture(scene)
  scene.updateMatrixWorld(true)
  const ray=new THREE.Raycaster()
  function clear(position,target){
    assert.ok(position.z>3.5)
    const delta=target.clone().sub(position),distance=delta.length()
    ray.set(position,delta.normalize());ray.far=distance-.01
    assert.equal(ray.intersectObject(root,true).length,0)
  }
  for(const aspect of [.4,.6,1,1.6,2.4,3]){
    const camera=new THREE.PerspectiveCamera(42,aspect,.1,90)
    const nav=createCameraController(camera,{aspect})
    for(const id of [null,...STATIONS.map(s=>s.projectId),null]){
      nav.select(id)
      const pose=getFramedPose(id,aspect)
      for(let i=0;i<25;i++){
        nav.update(.05)
        for(const station of STATIONS)clear(camera.position,new THREE.Vector3(...station.pose.target))
      }
      assert.ok(camera.position.distanceTo(pose.position)<1e-8)
    }
    nav.startIntro()
    for(let i=0;i<85;i++){
      nav.update(.05)
      for(const station of STATIONS)clear(camera.position,new THREE.Vector3(...station.pose.target))
    }
  }
  disposeScene(scene)
})
test('themes reuse architecture and the directional shadow setup remains unchanged',()=>{
  const scene=new THREE.Scene(),env=createLabEnvironment(scene)
  env.setTheme('dark');configureLabShadows(scene)
  const root=scene.getObjectByName('lab-architecture')
  const wall=root.children[0],geometry=wall.geometry,material=wall.material
  assert.equal(material.color.getHex(),getLabLook('dark').wall)
  env.setTheme('light')
  assert.equal(wall.geometry,geometry);assert.equal(wall.material,material)
  assert.equal(material.color.getHex(),getLabLook('light').wall)
  assert.equal(scene.children.filter(n=>n.isLight&&n.castShadow).length,1)
  root.traverse(n=>{if(n.isMesh)assert.equal(n.castShadow,false)})
  disposeScene(scene)
})
test('shared architecture resources are disposed exactly once',()=>{
  const scene=new THREE.Scene(),{root}=createLabArchitecture(scene)
  const resources=new Set()
  root.traverse(n=>{if(n.geometry)resources.add(n.geometry);if(n.material)resources.add(n.material);if(n.isInstancedMesh)resources.add(n)})
  const counts=new Map()
  for(const resource of resources){counts.set(resource,0);resource.addEventListener('dispose',()=>counts.set(resource,counts.get(resource)+1))}
  disposeScene(scene)
  assert.equal(scene.children.length,0)
  for(const count of counts.values())assert.equal(count,1)
})
