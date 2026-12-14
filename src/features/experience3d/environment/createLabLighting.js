import * as THREE from 'three'
import { box,group,material,instancedBoxes } from '../scene/primitives.js'
import { SHADOW,getLabLook } from '../data/labLook.js'
import { STATIONS } from '../data/stations.js'
import { QUALITY } from '../performance/quality.js'

// Luzes de apoio sem sombras; a única shadow map pertence à luz direcional.
// X identifica a estação, Y é altura, Z negativo fica atrás da bancada.
export const LIGHT_ZONES=Object.freeze([
  Object.freeze({id:'photo-organizer',color:0xffc48b,x:STATIONS[0].x}),
  Object.freeze({id:'gias',color:0xe5edff,x:STATIONS[1].x}),
  Object.freeze({id:'portfolio',color:0xbca3ff,x:STATIONS[2].x}),
])

export function createLabLighting(scene){
  const hemi=new THREE.HemisphereLight(0xe4eaff,0x77717f,1.55)
  hemi.name='lab-ambient'
  const key=new THREE.DirectionalLight(0xffe6c6,3)
  key.name='lab-key'
  key.position.set(-5,9,6)
  key.castShadow=true
  key.shadow.mapSize.set(SHADOW.size,SHADOW.size)
  Object.assign(key.shadow.camera,{left:SHADOW.left,right:SHADOW.right,top:SHADOW.top,bottom:SHADOW.bottom,near:SHADOW.near,far:SHADOW.far})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=SHADOW.bias;key.shadow.normalBias=SHADOW.normalBias
  // Luz traseira de recorte: separa as silhuetas dos objetos e a parede.
  const fill=new THREE.DirectionalLight(0x9fafff,1.15)
  fill.name='lab-rim';fill.position.set(6,5,-4)
  scene.add(hemi,key,fill)
  const root=group(scene)
  root.name='lab-luminaires'
  const housing=material(0x273342,.68,.18)
  // Luminárias traseiras embutidas, sem cobertura sobre as estações.
  // O painel termina em Z=-4.8945; face das faixas à sua frente.
  instancedBoxes(root,LIGHT_ZONES.flatMap(zone=>[
    [3.15,.20,.10,zone.x,4.35,-4.76],
    [.16,1.05,.10,zone.x-1.42,3.55,-4.76],
  ]),housing)
  const bands=LIGHT_ZONES.map(zone=>{
    const diffuser=new THREE.MeshBasicMaterial({color:zone.color,toneMapped:true})
    // Material autoiluminado representa o difusor, não ilumina outros objetos.
    instancedBoxes(root,[
      [2.91,.068,.025,zone.x,4.35,-4.695],
      [.055,.86,.025,zone.x-1.42,3.55,-4.695],
    ],diffuser)
    return diffuser
  })
  // Uma luz real por zona no perfil elevado. A lei de atenuação é aproximadamente
  // inverso do quadrado da distância (decay=2), com limite de alcance de 6 unidades.
  const points=LIGHT_ZONES.map(zone=>{
    const light=new THREE.PointLight(zone.color,0,6,2)
    light.name='lab-zone-'+zone.id
    light.position.set(zone.x,4.65,-.85)
    light.castShadow=false;light.visible=false
    scene.add(light)
    return light
  })
  // Equilibrada: uma luz real neutra de apoio na zona central; não há três loops
  // de iluminação adicionais no shader. Reduzida: só a iluminação base e difusores.
  const shared=new THREE.PointLight(0xe5edff,0,7.5,2)
  shared.name='lab-zone-balanced';shared.position.set(0,4.8,-.85)
  shared.castShadow=false;shared.visible=false;scene.add(shared)
  root.traverse(node=>{node.userData.ignorePicking=true;if(node.isMesh)node.userData.noCastShadow=true})
  let look=getLabLook('dark'),level='high'
  function apply(){
    hemi.intensity=look.hemisphere
    key.intensity=look.key
    fill.intensity=look.fill
    housing.color.setHex(look.luminaireHousing)
    bands.forEach((mat,i)=>mat.color.setHex(LIGHT_ZONES[i].color).multiplyScalar(look.diffuserStrength))
    const count=QUALITY[level]?.zoneLights??0
    points.forEach((light,i)=>{
      light.visible=count===3
      light.intensity=light.visible?look.zoneIntensity[i]:0
    })
    shared.visible=count===1
    shared.intensity=shared.visible?look.balancedZone:0
  }
  function setTheme(next){look=next;apply()}
  function setQuality(next){if(level!==next){level=next;apply()}}
  function setShadowSize(size){
    key.castShadow=size>0
    if(size>0&&key.shadow.mapSize.x!==size){
      key.shadow.map?.dispose()
      key.shadow.map=null
      key.shadow.mapSize.set(size,size)
    }else if(!size&&key.shadow.map){
      key.shadow.map.dispose()
      key.shadow.map=null
    }
    key.shadow.needsUpdate=true
  }
  apply()
  return {root,key,points,shared,setTheme,setQuality,setShadowSize}
}
