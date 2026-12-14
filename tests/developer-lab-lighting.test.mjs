import test from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {createLabLighting,LIGHT_ZONES} from '../src/features/experience3d/environment/createLabLighting.js'
import {createLabEnvironment} from '../src/features/experience3d/environment/createLabEnvironment.js'
import {createLabArchitecture} from '../src/features/experience3d/environment/createLabArchitecture.js'
import {configureLabShadows} from '../src/features/experience3d/environment/configureLabShadows.js'
import {disposeScene} from '../src/features/experience3d/scene/createLabScene.js'
import {getLabLook,SHADOW} from '../src/features/experience3d/data/labLook.js'
import {QUALITY} from '../src/features/experience3d/performance/quality.js'

test('one shadow caster and three correctly positioned local support lights',()=>{
 const scene=new THREE.Scene(),lights=createLabLighting(scene)
 assert.equal(scene.children.filter(n=>n.isLight&&n.castShadow).length,1)
 assert.equal(lights.key.shadow.mapSize.x,SHADOW.size)
 assert.equal(lights.points.length,3)
 lights.points.forEach((p,i)=>{
  assert.equal(p.position.x,LIGHT_ZONES[i].x)
  assert.equal(p.decay,2);assert.equal(p.distance,6)
  assert.equal(p.castShadow,false);assert.equal(p.visible,true)
 })
 disposeScene(scene)
})
test('environment quality enables only preset number of local lights',()=>{
 const scene=new THREE.Scene(),env=createLabEnvironment(scene)
 const children=[...scene.children]
 for(const level of ['low','balanced','high','balanced','low']){
  env.setQuality(level)
  assert.equal(scene.children.filter(n=>n.isPointLight&&n.visible).length,QUALITY[level].zoneLights)
  assert.deepEqual(scene.children,children)
 }
 disposeScene(scene)
})
test('theme changes intensity and housing without replacing resources or changing profile',()=>{
 const scene=new THREE.Scene(),lights=createLabLighting(scene)
 lights.setQuality('balanced')
 const material=lights.root.children[0].material
 lights.setTheme(getLabLook('light'))
 assert.equal(lights.shared.intensity,getLabLook('light').balancedZone)
 assert.equal(lights.root.children[0].material,material)
 assert.equal(material.color.getHex(),getLabLook('light').luminaireHousing)
 assert.ok(lights.points.every(p=>!p.visible&&p.intensity===0))
 lights.setQuality('high')
 lights.points.forEach((p,i)=>assert.equal(p.intensity,getLabLook('light').zoneIntensity[i]))
 lights.setTheme(getLabLook('dark'))
 assert.equal(lights.points[0].intensity,getLabLook('dark').zoneIntensity[0])
 disposeScene(scene)
})
test('luminaires remain behind stations, are not pickable or shadow casters',()=>{
 const scene=new THREE.Scene(),{root}=createLabLighting(scene)
 configureLabShadows(scene);scene.updateMatrixWorld(true)
 const bounds=new THREE.Box3().setFromObject(root)
 assert.ok(bounds.max.z < -4.5)
 assert.equal(root.children.length,4)
 root.traverse(n=>{assert.equal(n.userData.ignorePicking,true);if(n.isMesh)assert.equal(n.castShadow,false)})
 disposeScene(scene)
})
test('rear architecture uses simpler lighting and scene disposal releases luminaires once',()=>{
 const scene=new THREE.Scene(),{root}=createLabArchitecture(scene),lights=createLabLighting(scene)
 root.traverse(n=>{if(n.isMesh)assert.ok(n.material.isMeshLambertMaterial)})
 const resources=new Set()
 lights.root.traverse(n=>{if(n.geometry)resources.add(n.geometry);if(n.material)resources.add(n.material);if(n.isInstancedMesh)resources.add(n)})
 const counts=new Map()
 for(const r of resources){counts.set(r,0);r.addEventListener('dispose',()=>counts.set(r,counts.get(r)+1))}
 disposeScene(scene)
 for(const count of counts.values())assert.equal(count,1)
})
