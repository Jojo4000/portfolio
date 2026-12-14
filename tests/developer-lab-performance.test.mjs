import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {QUALITY,resolveQuality,renderSettings} from '../src/features/experience3d/performance/quality.js'
import {createFrameLoop} from '../src/features/experience3d/performance/frameLoop.js'
import {createMetricsSampler} from '../src/features/experience3d/performance/metrics.js'
import {instancedBoxes} from '../src/features/experience3d/scene/primitives.js'
import {createLabEnvironment} from '../src/features/experience3d/environment/createLabEnvironment.js'

test('quality selects appropriate auto and respects manual overrides',()=>{
  assert.equal(resolveQuality('auto',450,8),'low')
  assert.equal(resolveQuality('auto',1200,4),'balanced')
  assert.equal(resolveQuality('auto',1200,8),'high')
  assert.equal(resolveQuality('high',450,2),'high')
})
test('pixel budget, device ratio, GPU limits and shadow presets',()=>{
  for(const mode of Object.keys(QUALITY)){
    const s=renderSettings(mode,{width:3840,height:2160,dpr:3,maxDimension:2048,maxTexture:1024})
    assert.ok(3840*s.ratio<=2048+1e-8)
    assert.ok(3840*2160*s.ratio**2<=QUALITY[mode].maxPixels+1e-8)
    assert.ok(s.shadow<=1024)
  }
  assert.equal(renderSettings('low',{width:400,height:300}).shadow,0)
  assert.equal(renderSettings('high',{width:800,height:500,dpr:2}).ratio,1.5)
})
test('frame loop suspends pending callback and resumes without hidden delta',()=>{
  let id=0;const queued=new Map(),deltas=[]
  const loop=createFrameLoop({request:fn=>{queued.set(++id,fn);return id},cancel:n=>queued.delete(n),onFrame:(now,dt)=>deltas.push(dt)})
  function frame(now){const [key,fn]=queued.entries().next().value;queued.delete(key);fn(now)}
  loop.start();loop.start();assert.equal(queued.size,1)
  frame(10);frame(26);loop.stop();assert.equal(queued.size,0)
  loop.start();frame(10000);assert.deepEqual(deltas,[0,.016,0])
  loop.stop()
})
test('frame loop can stop inside a frame without rescheduling',()=>{
  let callback,requests=0
  const loop=createFrameLoop({request:fn=>{callback=fn;return ++requests},cancel:()=>{},onFrame:()=>loop.stop()})
  loop.start();callback(0);assert.equal(requests,1);assert.equal(loop.running,false)
})
test('metrics measure interval rate and CPU mean, reset excludes hidden time',()=>{
  const sampler=createMetricsSampler(1000)
  assert.equal(sampler.record(0,3,false,{}),null)
  for(let t=20;t<1000;t+=20)assert.equal(sampler.record(t,2,false,{}),null)
  const s=sampler.record(1000,2,true,{calls:20})
  assert.equal(s.fps,50);assert.equal(s.frameMs,20);assert.equal(s.cpuMs,2)
  assert.equal(s.shadowUpdates,1);assert.equal(s.calls,20)
  sampler.reset();assert.equal(sampler.record(20000,2,false,{}),null)
})
test('instancing preserves per-object transforms and bounds',()=>{
  const group=new THREE.Group(),mat=new THREE.MeshStandardMaterial()
  const mesh=instancedBoxes(group,[[2,3,4,1,2,3],[1,1,1,-1,0,2]],mat)
  assert.equal(group.children.length,1);assert.equal(mesh.count,2)
  const matrix=new THREE.Matrix4(),v=new THREE.Vector3()
  mesh.getMatrixAt(0,matrix);v.setFromMatrixPosition(matrix);assert.deepEqual(v.toArray(),[1,2,3])
  v.setFromMatrixScale(matrix);assert.deepEqual(v.toArray(),[2,3,4])
  assert.ok(mesh.boundingSphere.radius>0)
  mesh.dispose();mesh.geometry.dispose();mat.dispose()
})
test('shadow resolution switches and releases previous target',()=>{
  const scene=new THREE.Scene(),env=createLabEnvironment(scene)
  const light=scene.children.find(n=>n.isDirectionalLight&&n.castShadow)
  const target=new THREE.WebGLRenderTarget(2048,2048);let disposed=0
  target.addEventListener('dispose',()=>disposed++);light.shadow.map=target
  env.setShadowSize(1024)
  assert.equal(disposed,1);assert.equal(light.shadow.map,null);assert.equal(light.shadow.mapSize.x,1024)
  env.setShadowSize(0);assert.equal(light.castShadow,false)
  env.setShadowSize(2048);assert.equal(light.castShadow,true)
  const geometries=new Set(),materials=new Set()
  scene.traverse(n=>{if(n.isInstancedMesh)n.dispose();if(n.geometry)geometries.add(n.geometry);if(n.material)materials.add(n.material);n.shadow?.dispose()})
  for(const g of geometries)g.dispose();for(const m of materials)m.dispose()
})
