import * as THREE from 'three'
import {box,group,instancedBoxes} from '../scene/primitives.js'
import {LAB_DIMENSIONS as D} from '../data/labDimensions.js'

// Só arquitetura estática posterior; não pertence às raízes selecionáveis.
export function createLabArchitecture(scene){
  const root=group(scene)
  root.name='lab-architecture'
  // Lambert no fundo reduz a complexidade por fragmento. A bancada e as peças
  // mantêm MeshStandardMaterial; a decoração não necessita de reflexos PBR.
  const wallMat=new THREE.MeshLambertMaterial({color:0x283241})
  const panelMat=new THREE.MeshLambertMaterial({color:0x394659})
  const frameMat=new THREE.MeshLambertMaterial({color:0x536176})
  const insetMat=new THREE.MeshLambertMaterial({color:0x1e2735})
  const w=D.wall,s=D.side,p=D.panel
  box(root,w.width,w.height,w.depth,0,w.height/2,w.z,wallMat)
  instancedBoxes(root,[-s.x,s.x].map(x=>[s.width,s.height,s.depth,x,s.height/2,s.z]),wallMat)
  // Superfícies ligeiramente afastadas da parede para não provocar z-fighting.
  instancedBoxes(root,D.bays.map(x=>[p.width,p.height,p.depth,x,p.y,p.z]),panelMat)
  instancedBoxes(root,D.bays.map(x=>[3.28,3.38,0.045,x,p.y,-4.917]),insetMat)
  // Pilares e travessas na face posterior. Nada cruza o corredor Z positivo.
  instancedBoxes(root,D.columns.map(x=>[0.22,5.65,0.29,x,2.9,-4.89]),frameMat)
  instancedBoxes(root,[0.38,5.42].map(y=>[19.8,0.14,0.28,0,y,-4.87]),frameMat)
  // Moldura baixa nos laterais, sem cobertura opaca sobre a bancada.
  instancedBoxes(root,[-9.77,9.77].flatMap(x=>[0.38,5.42].map(y=>[0.10,0.14,3.8,x,y,-3.22])),frameMat)
  // Nenhuma decoração posterior deve alterar as sombras principais da bancada.
  root.traverse(node=>{node.userData.ignorePicking=true;if(node.isMesh)node.userData.noCastShadow=true})
  function setTheme(look){
    wallMat.color.setHex(look.wall)
    panelMat.color.setHex(look.wallPanel)
    frameMat.color.setHex(look.wallFrame)
    insetMat.color.setHex(look.wallInset)
  }
  return {root,setTheme}
}
