import * as THREE from 'three'
import {box} from '../scene/primitives.js'
import {createFloorFinish} from './createLabMaterials.js'
import {LAB_DIMENSIONS as D} from '../data/labDimensions.js'

// Pavimento plano com juntas desenhadas num único LineSegments.
// Evita centenas de caixas/triângulos. O chão continua a receber sombras.
export function createLabFloor(scene){
  const f=D.floor,halfX=f.width/2,halfZ=f.depth/2
  const finish=createFloorFinish()
  const ground=box(scene,f.width,f.height,f.depth,0,f.y,0,finish.material)
  ground.name='lab-floor'
  ground.receiveShadow=true
  ground.userData.noCastShadow=true
  ground.userData.ignorePicking=true
  const points=[]
  const y=0.005 // acima do chão (Y=-0.01), abaixo dos marcadores de navegação.
  for(let x=-halfX+f.tile;x<halfX;x+=f.tile){
    points.push(x,y,-halfZ,x,y,halfZ)
  }
  for(let z=-halfZ+f.tile;z<halfZ;z+=f.tile){
    points.push(-halfX,y,z,halfX,y,z)
  }
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  const seams=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0x45536a,transparent:true,opacity:.31,depthWrite:false}))
  seams.name='lab-floor-seams'
  seams.userData.ignorePicking=true
  scene.add(seams)
  // Perímetro técnico em U, aberto à frente: indica a área de trabalho.
  const border=new THREE.Line(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-9.65,0.009,5.25),new THREE.Vector3(-9.65,0.009,-4.7),
    new THREE.Vector3(9.65,0.009,-4.7),new THREE.Vector3(9.65,0.009,5.25),
  ]),new THREE.LineBasicMaterial({color:0x637084,transparent:true,opacity:.58,depthWrite:false}))
  border.name='lab-floor-boundary';border.userData.ignorePicking=true;scene.add(border)
  function setTheme(look){
    finish.setTheme(look)
    seams.material.color.setHex(look.grid);seams.material.opacity=look.gridOpacity
    border.material.color.setHex(look.floorBorder)
  }
  return {ground,seams,border,setTheme,setQuality:finish.setQuality}
}
