import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { createCameraController, getFramedPose, smoothstep, TRANSITION_SECONDS } from '../src/features/experience3d/navigation/cameraController.js'
import { pointerToNdc, createPicking } from '../src/features/experience3d/interactions/picking.js'
import { STATIONS, resolveStation } from '../src/features/experience3d/data/stations.js'

const near = (a,b) => assert.ok(a.distanceTo(b) < 1e-8, 'vectors differ')
const rig = (aspect = 1.6) => {
  const camera = new THREE.PerspectiveCamera(42,aspect,0.1,90)
  const arrived = []
  const controller = createCameraController(camera,{aspect,onArrival:id=>arrived.push(id)})
  return { camera, controller, arrived }
}
test('easing boundaries and midpoint', () => {
  assert.equal(smoothstep(-1),0); assert.equal(smoothstep(0.5),0.5); assert.equal(smoothstep(2),1)
})
test('station resolution and valid overview fallback', () => {
  assert.equal(resolveStation('bad'),null)
  near(getFramedPose('bad',1.6).position,getFramedPose(null,1.6).position)
})
test('all stations arrive at exact positions and stay in front of bench', () => {
  for (const aspect of [0.55,1.6,2.4]) {
    const { camera,controller,arrived } = rig(aspect)
    for (const station of [...STATIONS,null]) {
      const id = station?.projectId ?? null
      controller.select(id)
      for(let i=0;i<60;i++){ controller.update(TRANSITION_SECONDS/59); assert.ok(camera.position.z > 3.5) }
      near(camera.position,getFramedPose(id,aspect).position)
      assert.equal(controller.moving,false)
      assert.equal(arrived.at(-1),id)
    }
  }
})
test('redirection starts at current position and orientation, no position jump', () => {
  const { camera,controller,arrived } = rig()
  controller.select('photo-organizer'); controller.update(0.45)
  const p = camera.position.clone(), q = camera.quaternion.clone()
  controller.select('portfolio'); near(camera.position,p); assert.ok(camera.quaternion.angleTo(q)<1e-7)
  controller.update(0); near(camera.position,p)
  controller.update(1.2); assert.deepEqual(arrived,['portfolio'])
})
test('reduced motion snaps; reselect is idempotent', () => {
  const { camera,controller,arrived } = rig()
  controller.select('gias'); controller.update(0.01,true)
  near(camera.position,getFramedPose('gias',1.6).position)
  assert.equal(controller.select('gias'),false); assert.deepEqual(arrived,['gias'])
  controller.select(null,{immediate:true}); assert.deepEqual(arrived,['gias',null])
})
test('resize during travel restarts from current pose; final target is reframed', () => {
  const {camera,controller}=rig()
  controller.select('gias');controller.update(0.4)
  const p=camera.position.clone();controller.resize(0.65);near(camera.position,p)
  controller.update(1.2);near(camera.position,getFramedPose('gias',0.65).position)
})
test('pointer normalization uses CSS coordinates, rejects outside', () => {
  const rect={left:100,top:50,width:400,height:200}
  assert.deepEqual(pointerToNdc(300,150,rect).toArray(),[0,0])
  assert.deepEqual(pointerToNdc(100,50,rect).toArray(),[-1,1])
  assert.equal(pointerToNdc(99,50,rect),null)
})
test('raycasting selects a real child mesh and removes listeners', () => {
  const camera=new THREE.PerspectiveCamera(42,1,0.1,90)
  camera.position.set(0,0,6);camera.lookAt(0,0,0)
  const root=new THREE.Group();root.name='gias'
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial())
  root.add(mesh);root.updateMatrixWorld(true)
  const listeners=new Map(), selections=[]
  const canvas={style:{},getBoundingClientRect:()=>({left:0,top:0,width:400,height:400}),addEventListener:(type,fn)=>listeners.set(type,fn),removeEventListener:type=>listeners.delete(type)}
  const dispose=createPicking(canvas,camera,[root],{onSelect:id=>selections.push(id),onHover:()=>{}})
  const ev={clientX:200,clientY:200,pointerId:1,isPrimary:true,button:0,pointerType:'mouse'}
  listeners.get('pointerdown')(ev);listeners.get('pointerup')(ev)
  assert.deepEqual(selections,['gias'])
  listeners.get('pointerdown')(ev);listeners.get('pointerup')({...ev,clientX:230})
  assert.deepEqual(selections,['gias'])
  dispose();assert.equal(listeners.size,0)
  mesh.geometry.dispose();mesh.material.dispose()
})
