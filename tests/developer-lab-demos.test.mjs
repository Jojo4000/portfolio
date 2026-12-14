import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { PHOTOS, makePhotoPlan, initialPhoto, photoReducer } from '../src/features/experience3d/demos/photoModel.js'
import { STOCK_CAPACITY, initialStock, stockReducer, stockStatus } from '../src/features/experience3d/demos/stockModel.js'
import { MODULES, EDGES, initialPortfolio, portfolioReducer, relatedModules } from '../src/features/experience3d/demos/portfolioModel.js'
import { createPhotoOrganizer } from '../src/features/experience3d/stations/photoOrganizer.js'
import { createGias } from '../src/features/experience3d/stations/gias.js'
import { createPortfolio } from '../src/features/experience3d/stations/portfolio.js'
import { createPicking } from '../src/features/experience3d/interactions/picking.js'

// Canvas2D stub apenas para construir texturas; nenhum teste afirma renderizar WebGL.
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>({fillRect(){},clearRect(){},beginPath(){},arc(){},fill(){},moveTo(){},lineTo(){},fillText(){}})})}
function dispose(root){
  const materials=new Set(),geometries=new Set()
  root.traverse(node=>{if(node.geometry)geometries.add(node.geometry);if(node.material)materials.add(node.material)})
  for(const mat of materials){mat.map?.dispose();mat.dispose()}
  for(const geom of geometries)geom.dispose()
}
test('photo: both rules conserve six rows, one duplicate, no lost files',()=>{
  for(const rule of ['year','place']){
    const plan=makePhotoPlan(rule)
    assert.equal(plan.rows.length,PHOTOS.length)
    assert.equal(plan.groups.reduce((n,g)=>n+g.count,0),PHOTOS.length)
    assert.equal(plan.duplicates,1)
    assert.equal(plan.rows.find(row=>row.id==='P05').destination,'Duplicados')
    assert.equal(new Set(plan.rows.map(row=>row.id)).size,PHOTOS.length)
  }
  assert.deepEqual(makePhotoPlan('year').groups.map(g=>g.count),[2,3,1])
  assert.deepEqual(makePhotoPlan('place').groups.map(g=>g.count),[3,2,1])
})
test('photo: preview required before execution, rule changes invalidate preview, reset',()=>{
  let s=initialPhoto()
  assert.equal(photoReducer(s,{type:'execute'}),s)
  s=photoReducer(s,{type:'preview'});assert.equal(s.stage,'preview')
  s=photoReducer(s,{type:'execute'});assert.equal(s.stage,'organized')
  s=photoReducer(s,{type:'rule',rule:'place'});assert.deepEqual(s,{rule:'place',stage:'idle'})
  assert.deepEqual(photoReducer(s,{type:'reset'}),initialPhoto())
})
test('photo: real Three.js cards move, pause, reduced motion and reset',()=>{
  const root=new THREE.Group(),demo=createPhotoOrganizer(root)
  const cards=root.children.filter(node=>node.isGroup)
  const before=cards.map(card=>card.position.clone())
  demo.setState({rule:'year',stage:'preview'})
  assert.ok(cards.every((card,i)=>card.position.equals(before[i])))
  demo.setState({rule:'year',stage:'organized'})
  demo.update(0.3,{paused:true})
  assert.ok(cards.every((card,i)=>card.position.equals(before[i])))
  demo.update(0.3,{})
  assert.ok(!cards[0].position.equals(before[0]))
  demo.update(0,{reduced:true})
  assert.ok(cards.every(card=>card.position.x>0))
  demo.setState(initialPhoto());demo.update(0,{reduced:true})
  assert.ok(cards.every((card,i)=>card.position.equals(before[i])))
  dispose(root)
})
test('stock: bounds, movement history, threshold and reset',()=>{
  let s=initialStock()
  for(let i=0;i<12;i++)s=stockReducer(s,{type:'remove'})
  assert.equal(s.quantity,0);assert.equal(stockStatus(s.quantity),'empty');assert.equal(s.movements.length,5)
  assert.equal(stockReducer(s,{type:'remove'}),s)
  for(let i=0;i<12;i++)s=stockReducer(s,{type:'add'})
  assert.equal(s.quantity,STOCK_CAPACITY);assert.equal(stockStatus(2),'low');assert.equal(stockStatus(3),'ok')
  assert.equal(stockReducer(s,{type:'add'}),s)
  assert.deepEqual(stockReducer(s,{type:'reset'}),initialStock())
})
test('stock: visible crates equal quantity and reuse the same objects',()=>{
  const root=new THREE.Group(),demo=createGias(root)
  const crates=root.children.filter(node=>node.isGroup)
  assert.equal(crates.length,STOCK_CAPACITY)
  assert.equal(crates.filter(node=>node.visible).length,5)
  const originalCount=root.children.length
  for(let quantity=0;quantity<=STOCK_CAPACITY;quantity++){
    demo.setState({quantity});assert.equal(crates.filter(node=>node.visible).length,quantity)
    assert.equal(root.children.length,originalCount)
  }
  dispose(root)
})
test('portfolio: valid graph, select, related modules and reset',()=>{
  assert.equal(MODULES.length,3);assert.equal(EDGES.length,2)
  assert.deepEqual(relatedModules('ui'),['data','services'])
  assert.deepEqual(relatedModules('data'),['ui'])
  const initial=initialPortfolio()
  assert.equal(portfolioReducer(initial,{type:'select',id:'unknown'}),initial)
  const s=portfolioReducer(initial,{type:'select',id:'ui'})
  assert.equal(s.module,'ui');assert.deepEqual(portfolioReducer(s,{type:'reset'}),initial)
})
test('portfolio: real 3D module highlight changes and resets',()=>{
  const root=new THREE.Group(),demo=createPortfolio(root)
  const nodes=root.children.filter(node=>node.userData.demoModule)
  assert.equal(nodes.length,3)
  demo.setState({module:'ui'})
  assert.equal(nodes.find(node=>node.userData.demoModule==='ui').scale.x,1.14)
  assert.equal(nodes.find(node=>node.userData.demoModule==='data').scale.x,1)
  demo.setState(initialPortfolio());assert.ok(nodes.every(node=>node.scale.x===1))
  dispose(root)
})
test('picking: hidden meshes ignored and nested module can consume selection',()=>{
  const camera=new THREE.PerspectiveCamera(42,1,0.1,90);camera.position.z=6;camera.lookAt(0,0,0)
  const root=new THREE.Group();root.name='portfolio'
  const node=new THREE.Group();node.userData.demoModule='data'
  const geometry=new THREE.BoxGeometry(1,1,1),material=new THREE.MeshBasicMaterial()
  node.add(new THREE.Mesh(geometry,material));root.add(node)
  const hidden=new THREE.Group();hidden.visible=false;hidden.position.z=2;hidden.userData.demoModule='ui'
  hidden.add(new THREE.Mesh(geometry,material));root.add(hidden);root.updateMatrixWorld(true)
  const listeners=new Map(),selected=[],modules=[]
  const canvas={style:{},getBoundingClientRect:()=>({left:0,top:0,width:400,height:400}),addEventListener:(type,fn)=>listeners.set(type,fn),removeEventListener:type=>listeners.delete(type)}
  const disposePicking=createPicking(canvas,camera,[root],{onSelect:id=>selected.push(id),onHover:()=>{},onModule:(station,id)=>{modules.push([station,id]);return true}})
  const ev={clientX:200,clientY:200,pointerId:1,isPrimary:true,button:0,pointerType:'mouse'}
  listeners.get('pointerdown')(ev);listeners.get('pointerup')(ev)
  assert.deepEqual(modules,[['portfolio','data']]);assert.deepEqual(selected,[])
  disposePicking();assert.equal(listeners.size,0);dispose(root)
})
