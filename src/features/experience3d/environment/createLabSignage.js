import * as THREE from 'three'
import {group,instancedBoxes} from '../scene/primitives.js'
import {STATIONS} from '../data/stations.js'
import {getLabLook} from '../data/labLook.js'

// Alfabeto 5x7 desenhado para a sinalética técnica; sem fontes ou imagens externas.
// 1 = pixel da letra, 0 = transparente. Todas as legendas são decorativas.
const GLYPHS=Object.freeze({
 A:['01110','10001','10001','11111','10001','10001','10001'],
 B:['11110','10001','10001','11110','10001','10001','11110'],
 C:['01111','10000','10000','10000','10000','10000','01111'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 F:['11111','10000','10000','11110','10000','10000','10000'],
 G:['01111','10000','10000','10111','10001','10001','01111'],
 H:['10001','10001','10001','11111','10001','10001','10001'],
 I:['11111','00100','00100','00100','00100','00100','11111'],
 J:['00111','00010','00010','00010','10010','10010','01100'],
 K:['10001','10010','10100','11000','10100','10010','10001'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 M:['10001','11011','10101','10101','10001','10001','10001'],
 N:['10001','11001','10101','10011','10001','10001','10001'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 P:['11110','10001','10001','11110','10000','10000','10000'],
 Q:['01110','10001','10001','10001','10101','10010','01101'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 S:['01111','10000','10000','01110','00001','00001','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 U:['10001','10001','10001','10001','10001','10001','01110'],
 V:['10001','10001','10001','10001','10001','01010','00100'],
 W:['10001','10001','10001','10101','10101','11011','10001'],
 X:['10001','10001','01010','00100','01010','10001','10001'],
 Y:['10001','10001','01010','00100','00100','00100','00100'],
 Z:['11111','00001','00010','00100','01000','10000','11111'],
 '0':['01110','10001','10011','10101','11001','10001','01110'],
 '1':['00100','01100','00100','00100','00100','00100','01110'],
 '2':['01110','10001','00001','00010','00100','01000','11111'],
 '3':['11110','00001','00001','01110','00001','00001','11110'],
 '/':['00001','00010','00010','00100','01000','01000','10000'],
 '-':['00000','00000','00000','11111','00000','00000','00000'],
 ' ':['00000','00000','00000','00000','00000','00000','00000'],
})
export const SIGN_ZONES=Object.freeze([
 Object.freeze({id:STATIONS[0].projectId,x:STATIONS[0].x,text:'01 / ORGANIZAR',sub:'INPUT'}),
 Object.freeze({id:STATIONS[1].projectId,x:STATIONS[1].x,text:'02 / CONTROLAR',sub:'PROCESS'}),
 Object.freeze({id:STATIONS[2].projectId,x:STATIONS[2].x,text:'03 / APRESENTAR',sub:'OUTPUT'}),
])
// Atlas único de RGBA para quatro placas. Cada região tem a sua transformação UV.
// 512x128, margem transparente de 2 px; fonte pixelada com filtragem nearest.
// As linhas são armazenadas de baixo para cima (DataTexture sem flipY).
export function createSignAtlas(){
 const width=512,height=128,data=new Uint8Array(width*height*4)
 const regions=[]
 const rows=[
  {x:0,y:96,w:512,h:32,lines:[{text:'DEVELOPER LAB',scale:3}]},
  ...SIGN_ZONES.map((z,i)=>({x:0,y:64-i*32,w:512,h:32,lines:[{text:z.text,scale:2},{text:z.sub,scale:1}]})),
 ]
 function draw(text,scale,left,top){
  for(const [index,char] of [...text].entries()){
   const glyph=GLYPHS[char]??GLYPHS[' ']
   for(let gy=0;gy<7;gy++)for(let gx=0;gx<5;gx++)if(glyph[gy][gx]==='1'){
    for(let sy=0;sy<scale;sy++)for(let sx=0;sx<scale;sx++){
     const px=left+(index*6+gx)*scale+sx,py=top-gy*scale-sy
     const offset=(py*width+px)*4
     data[offset]=data[offset+1]=data[offset+2]=data[offset+3]=255
    }
   }
  }
 }
 for(const r of rows){
  const total=r.lines.reduce((h,line)=>h+7*line.scale,0)+(r.lines.length-1)*3
  let top=r.y+Math.floor((r.h+total)/2)-1
  // Centralizar dentro de uma sub-região mais estreita, evitando letras espremidas.
  const contentWidth=r.lines.length===1?252:192
  const startX=Math.floor((width-contentWidth)/2)
  for(const line of r.lines){
   const textWidth=(line.text.length*6-1)*line.scale
   draw(line.text,line.scale,Math.floor((width-textWidth)/2),top)
   top-=7*line.scale+3
  }
  regions.push({u0:startX/width,u1:(startX+contentWidth)/width,v0:r.y/height,v1:(r.y+r.h)/height})
 }
 const texture=new THREE.DataTexture(data,width,height,THREE.RGBAFormat)
 texture.name='lab-sign-atlas';texture.colorSpace=THREE.SRGBColorSpace
 texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter
 texture.generateMipmaps=false;texture.needsUpdate=true
 return {texture,regions}
}
export function createLabSignage(scene){
 const root=group(scene);root.name='lab-signage'
 const {texture,regions}=createSignAtlas()
 const look=getLabLook('dark')
 const plate=new THREE.MeshLambertMaterial({color:look.signPlate})
 // Título e identificadores são planos em coordenadas do mundo, não HUD HTML.
 // Z maior que as luminárias e painéis traseiros; não há sobreposição em Y.
 const plates=[
  {name:'lab-title',x:0,y:5.04,w:5.8,h:.52},
  ...SIGN_ZONES.map(z=>({name:'lab-sign-'+z.id,x:z.x,y:3.88,w:2.55,h:.48})),
 ]
 const panel=instancedBoxes(root,plates.map(p=>[p.w,p.h,.065,p.x,p.y,-4.62]),plate)
 panel.name='lab-sign-plates'
 const mat=new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.5,depthWrite:true,color:look.signText,toneMapped:false})
 const labels=plates.map((p,i)=>{
  const geometry=new THREE.PlaneGeometry(p.w-.18,p.h-.08)
  const uv=geometry.getAttribute('uv'),r=regions[i]
  for(let j=0;j<uv.count;j++)uv.setXY(j,r.u0+uv.getX(j)*(r.u1-r.u0),r.v0+uv.getY(j)*(r.v1-r.v0))
  const mesh=new THREE.Mesh(geometry,mat)
  mesh.name=p.name;mesh.position.set(p.x,p.y,-4.582);root.add(mesh)
  return mesh
 })
 root.traverse(n=>{n.userData.ignorePicking=true;if(n.isMesh)n.userData.noCastShadow=true})
 function setTheme(next){plate.color.setHex(next.signPlate);mat.color.setHex(next.signText)}
 return {root,labels,setTheme}
}
