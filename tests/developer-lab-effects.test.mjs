import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {createStationScan,SCAN_SECONDS,scanVertex,scanFragment} from '../src/features/experience3d/effects/stationScan.js'
import {createDataFlow,FLOW_SECONDS} from '../src/features/experience3d/effects/dataFlow.js'
import {getFlowPaths} from '../src/features/experience3d/effects/flowModel.js'
import {createCameraController,getFramedPose,INTRO_SECONDS} from '../src/features/experience3d/navigation/cameraController.js'
import {initialStock,stockReducer} from '../src/features/experience3d/demos/stockModel.js'

test('scan: ShaderMaterial, uniforms, pause, reduced motion and reset',()=>{
  const root=new THREE.Group(),scan=createStationScan(root,0xf0ac66)
  assert.ok(scan.mesh.material.isShaderMaterial)
  assert.ok(scanVertex.includes('projectionMatrix')&&scanFragment.includes('smoothstep'))
  scan.update(0.4,{active:true});const u=scan.mesh.material.uniforms
  assert.ok(u.uProgress.value>0&&u.uProgress.value<1)
  scan.update(0.5,{active:true,paused:true});assert.equal(u.uProgress.value,0.4/SCAN_SECONDS)
  scan.update(0,{active:true,reduced:true});assert.equal(u.uProgress.value,1)
  scan.update(0,{active:false});assert.equal(scan.mesh.visible,false)
  scan.mesh.geometry.dispose();scan.mesh.material.dispose()
})
test('flow paths: photo preserves counts, stock direction, portfolio dependencies only',()=>{
  const paths=getFlowPaths('photo-organizer',{stage:'idle',rule:'year'},{stage:'preview',rule:'year'})
  assert.deepEqual(paths.map(p=>p.count),[2,3,1])
  const s=initialStock(),removed=stockReducer(s,{type:'remove'})
  const out=getFlowPaths('gias',s,removed)[0],inward=getFlowPaths('gias',removed,stockReducer(removed,{type:'add'}))[0]
  assert.deepEqual(out.from,inward.to);assert.deepEqual(out.to,inward.from)
  assert.equal(getFlowPaths('gias',removed,initialStock()).length,0)
  assert.equal(getFlowPaths('portfolio',{module:null},{module:'ui'}).length,2)
  assert.equal(getFlowPaths('portfolio',{module:null},{module:'data'}).length,1)
  assert.deepEqual(getFlowPaths('portfolio',null,{module:'data'}),[])
})
test('flow pool: bounded, pauses, clears with reduced motion and expires',()=>{
  const root=new THREE.Group(),flow=createDataFlow(root)
  const path={from:[0,0,0],to:[2,0,0],color:0xffffff,count:12}
  flow.trigger([path]);flow.update(0.3)
  assert.equal(flow.particles.length,9)
  const p=flow.particles[0].mesh
  assert.ok(p.visible&&p.position.x>0)
  const before=p.position.clone();flow.update(0.4,{paused:true});assert.ok(p.position.equals(before))
  flow.update(0,{reduced:true});assert.ok(flow.particles.every(p=>!p.mesh.visible))
  flow.trigger([path]);flow.update(FLOW_SECONDS);assert.ok(flow.particles.every(p=>!p.mesh.visible))
  assert.equal(root.children.length,9)
  flow.particles[0].mesh.geometry.dispose();for(const p of flow.particles)p.mesh.material.dispose()
})
test('intro: opt-in, pause, bounded front path and exact overview return',()=>{
  const camera=new THREE.PerspectiveCamera(42,1.6,0.1,90),events=[]
  const nav=createCameraController(camera,{aspect:1.6,onIntroChange:value=>events.push(value)})
  const p=camera.position.clone();assert.equal(nav.startIntro(),true)
  nav.update(0.5);assert.ok(!camera.position.equals(p));const paused=camera.position.clone()
  nav.update(1,false,true);assert.ok(camera.position.equals(paused))
  for(let i=0;i<48;i++){nav.update(INTRO_SECONDS/48);assert.ok(camera.position.z>3.5)}
  assert.ok(camera.position.equals(p));assert.deepEqual(events,[true,false])
  assert.equal(nav.presenting,false);assert.equal(nav.selected,null)
})
test('intro: station selection interrupts without jumping; reduced motion ends',()=>{
  const camera=new THREE.PerspectiveCamera(42,1.6,0.1,90)
  const nav=createCameraController(camera,{aspect:1.6})
  nav.startIntro();nav.update(1);const p=camera.position.clone()
  nav.select('gias');assert.ok(camera.position.equals(p));assert.equal(nav.presenting,false)
  nav.update(1.2);assert.ok(camera.position.distanceTo(getFramedPose('gias',1.6).position)<1e-8)
  nav.select(null,{immediate:true});nav.startIntro();nav.update(0,true)
  assert.equal(nav.presenting,false);assert.ok(camera.position.distanceTo(getFramedPose(null,1.6).position)<1e-8)
})
