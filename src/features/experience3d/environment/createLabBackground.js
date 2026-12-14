import * as THREE from 'three'
import {group,instancedBoxes} from '../scene/primitives.js'
import {getLabLook} from '../data/labLook.js'
import {QUALITY} from '../performance/quality.js'

// Elementos passivos em dois planos: racks exteriores e diagramas na parede.
// Não constituem um servidor real nem uma ligação entre os programas.
export function createLabBackground(scene){
 const root=group(scene);root.name='lab-background'
 const look=getLabLook('dark')
 const shellMat=new THREE.MeshLambertMaterial({color:look.rackShell})
 const faceMat=new THREE.MeshLambertMaterial({color:look.rackFace})
 const lineMat=new THREE.LineBasicMaterial({color:look.technicalLine})
 const ledMat=new THREE.MeshBasicMaterial({color:0x91c5b7,toneMapped:true})
 const rackX=[-8,8]
 // Racks atrás da bancada, afastados dos objetos das estações.
 const shells=instancedBoxes(root,rackX.map(x=>[1.38,2.65,.58,x,1.325,-3.85]),shellMat)
 shells.name='lab-rack-shells'
 const faces=instancedBoxes(root,rackX.flatMap(x=>Array.from({length:6},(_,i)=>[1.18,.27,.055,x,.47+i*.37,-3.528])),faceMat)
 faces.name='lab-rack-faces'
 const leds=instancedBoxes(root,rackX.flatMap(x=>Array.from({length:6},(_,i)=>[.065,.055,.018,x+.43,.47+i*.37,-3.488])),ledMat)
 leds.name='lab-rack-leds'
 // Diagrama estático de fluxo. Um único LineSegments, sem texturas nem animação.
 const points=[]
 const segment=(x1,y1,x2,y2,z=-4.79)=>points.push(x1,y1,z,x2,y2,z)
 const rectangle=(x,y,w,h)=>{
  segment(x-w/2,y-h/2,x+w/2,y-h/2);segment(x+w/2,y-h/2,x+w/2,y+h/2)
  segment(x+w/2,y+h/2,x-w/2,y+h/2);segment(x-w/2,y+h/2,x-w/2,y-h/2)
 }
 for(const x of [-4.25,0,4.25]){
  // Linhas fora da sinalética e das luminárias (faixa y 2,35–3,20).
  rectangle(x-.66,2.88,.45,.28);rectangle(x+.66,2.88,.45,.28);rectangle(x,2.48,.65,.25)
  segment(x-.43,2.88,x,2.88);segment(x,2.88,x+.43,2.88);segment(x,2.88,x,2.605)
 }
 const geometry=new THREE.BufferGeometry()
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
 const diagram=new THREE.LineSegments(geometry,lineMat);diagram.name='lab-wall-diagrams';root.add(diagram)
 // Um lote de pequenos frisos junto à base dos painéis, acima da travessa.
 const ribs=instancedBoxes(root,[-8,-4,0,4,8].flatMap(x=>Array.from({length:5},(_,i)=>[.19,.075,.035,x+(i-2)*.34,1.28,-4.79])),faceMat)
 ribs.name='lab-wall-ribs'
 root.traverse(n=>{n.userData.ignorePicking=true;if(n.isMesh)n.userData.noCastShadow=true})
 function setTheme(next){
  shellMat.color.setHex(next.rackShell);faceMat.color.setHex(next.rackFace)
  lineMat.color.setHex(next.technicalLine)
 }
 function setQuality(level){
  const detail=QUALITY[level]?.backgroundDetail??0
  // As silhuetas exteriores permanecem; as peças pequenas são ocultadas sem realocação.
  faces.visible=detail>=1;diagram.visible=detail>=1
  leds.visible=detail>=2;ribs.visible=detail>=2
 }
 setQuality('high')
 return {root,setTheme,setQuality}
}
