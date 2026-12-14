import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { createLabEnvironment } from '../src/features/experience3d/environment/createLabEnvironment.js'
import { configureLabShadows } from '../src/features/experience3d/environment/configureLabShadows.js'
import { getLabLook, SHADOW } from '../src/features/experience3d/data/labLook.js'

function clean(scene){
  const geoms=new Set(),mats=new Set()
  scene.traverse(node=>{if(node.geometry)geoms.add(node.geometry);if(node.material)mats.add(node.material);node.shadow?.dispose()})
  for(const g of geoms)g.dispose()
  for(const m of mats)m.dispose()
}
test('environment: only key light casts, shadow camera bounded, ground receives',()=>{
  const scene=new THREE.Scene()
  const env=createLabEnvironment(scene)
  env.setTheme('dark');configureLabShadows(scene)
  const casting=scene.children.filter(n=>n.isLight&&n.castShadow)
  assert.equal(casting.length,1)
  assert.equal(casting[0].shadow.mapSize.x,SHADOW.size)
  assert.equal(casting[0].shadow.camera.left,SHADOW.left)
  const ground=scene.children.find(n=>n.userData.noCastShadow)
  assert.equal(ground.castShadow,false);assert.equal(ground.receiveShadow,true)
  clean(scene)
})
test('environment: theme updates existing objects rather than rebuilding geometry',()=>{
  const scene=new THREE.Scene(),env=createLabEnvironment(scene)
  env.setTheme('dark');const children=[...scene.children]
  const ground=children.find(n=>n.userData.noCastShadow)
  assert.equal(scene.background.getHex(),getLabLook('dark').background)
  env.setTheme('light')
  assert.equal(scene.background.getHex(),getLabLook('light').background)
  assert.equal(ground.material.color.getHex(),getLabLook('light').floor)
  assert.deepEqual(scene.children,children)
  clean(scene)
})
test('shadow flags exclude transparent and basic materials',()=>{
  const scene=new THREE.Scene()
  const geometry=new THREE.BoxGeometry()
  const physical=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial())
  const label=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({transparent:true}))
  const translucent=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({transparent:true}))
  scene.add(physical,label,translucent);configureLabShadows(scene)
  assert.equal(physical.castShadow,true);assert.equal(physical.receiveShadow,true)
  assert.equal(label.castShadow,false);assert.equal(translucent.castShadow,false)
  clean(scene)
})
