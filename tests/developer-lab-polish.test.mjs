import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {FOV,STATIONS} from '../src/features/experience3d/data/stations.js'
import {getFramedPose,createCameraController,INTRO_SECONDS} from '../src/features/experience3d/navigation/cameraController.js'

function project(pose,aspect,point){
 const camera=new THREE.PerspectiveCamera(FOV,aspect,.1,90)
 camera.position.copy(pose.position);camera.lookAt(pose.target);camera.updateMatrixWorld(true)
 return new THREE.Vector3(...point).project(camera)
}
test('overview keeps bench and rear title in frame across six representative aspect ratios',()=>{
 for(const aspect of [.4,.65,1,1.6,2.2,3]){
  const pose=getFramedPose(null,aspect)
  for(const x of [-6.7,6.7])for(const y of [0,1.26])for(const z of [-1.775,1.775]){
   const p=project(pose,aspect,[x,y,z])
   assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,'bench corner '+aspect+' '+p.toArray())
  }
  for(const x of [-2.9,2.9])for(const y of [4.78,5.3]){
   const p=project(pose,aspect,[x,y,-4.58])
   assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,'title '+aspect+' '+p.toArray())
  }
 }
})
test('station platforms remain framed and camera is forward of all structures',()=>{
 for(const aspect of [.4,.65,1,1.6,2.2,3]){
  for(const station of STATIONS){
   const pose=getFramedPose(station.projectId,aspect)
   assert.ok(pose.position.z>3.5)
   for(const dx of [-1.885,1.885])for(const z of [-1.435,1.435]){
    const p=project(pose,aspect,[station.x+dx,1.38,z])
    assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,'platform '+aspect+' '+station.projectId+' '+p.toArray())
   }
  }
 }
})
test('polished intro retains duration and exact return, front safety and pause',()=>{
 const camera=new THREE.PerspectiveCamera(FOV,2.2,.1,90)
 const nav=createCameraController(camera,{aspect:2.2})
 const initial=camera.position.clone(),orientation=camera.quaternion.clone()
 assert.equal(nav.startIntro(),true)
 for(let i=0;i<42;i++){
  nav.update(INTRO_SECONDS/42)
  assert.ok(camera.position.z>=initial.z-1e-8)
  const frozen=camera.position.clone();nav.update(.1,false,true);assert.ok(camera.position.distanceTo(frozen)<1e-8)
 }
 nav.update(.001)
 assert.equal(nav.presenting,false);assert.ok(camera.position.distanceTo(initial)<1e-8)
 assert.ok(camera.quaternion.angleTo(orientation)<1e-7)
})
