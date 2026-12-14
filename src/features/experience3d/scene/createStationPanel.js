import * as THREE from 'three'
import {group,material} from './primitives.js'

// A placa é uma peça 3D real, não uma fotografia. Coordenadas locais da estação.
// Frente +Z; inclinação negativa em X faz a normal apontar ligeiramente para cima.
export const PANEL=Object.freeze({
 width:3.42,height:.40,depth:.10,bevel:.018,corner:.055,
 y:.265,z:1.30,tilt:-.19,faceWidth:3.24,faceHeight:.34,faceZ:.071,
 textureWidth:1920,textureHeight:202,
})
export const PANEL_SUBTITLES=Object.freeze({
 'photo-organizer':'PHOTO ORGANIZER',gias:'GI&AS / INVENTORY',portfolio:'PORTFOLIO / REACT',
})
// Uma face de alta resolução com proporção aproximadamente igual à geometria.
// O fundo é opaco: o texto não recebe iluminação PBR nem perde contraste pelo tone mapping.
export function createPanelTexture(station,anisotropy=1,makeCanvas=()=>document.createElement('canvas')){
 const canvas=makeCanvas()
 canvas.width=PANEL.textureWidth;canvas.height=PANEL.textureHeight
 const ctx=canvas.getContext('2d')
 if(!ctx)throw Error('Canvas 2D indisponível para a placa da estação.')
 const w=canvas.width,h=canvas.height
 const accent='#'+new THREE.Color(station.accent).getHexString()
 const bg=ctx.createLinearGradient(0,0,0,h)
 bg.addColorStop(0,'#1d2835');bg.addColorStop(.42,'#101722');bg.addColorStop(1,'#192330')
 ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
 ctx.strokeStyle='#657487';ctx.lineWidth=2;ctx.strokeRect(2,2,w-4,h-4)
 // Faixa luminosa de referência; o shader animado sobrepõe-se na geometria.
 ctx.fillStyle=accent;ctx.fillRect(70,9,w-140,7)
 ctx.fillStyle='#f0f5ff';ctx.globalAlpha=.35;ctx.fillRect(76,9,w-152,2);ctx.globalAlpha=1
 const [number,title]=station.label.toUpperCase().split(' / ')
 ctx.font='bold 86px system-ui, sans-serif';ctx.textBaseline='middle'
 const maxWidth=w-340
 const textWidth=ctx.measureText(number+' / '+title).width
 if(textWidth>maxWidth)ctx.font='bold '+Math.floor(86*maxWidth/textWidth)+'px system-ui, sans-serif'
 const segments=[{text:number,color:'#f5f7fb'},{text:' / ',color:accent},{text:title,color:'#f5f7fb'}]
 const width=segments.reduce((n,s)=>n+ctx.measureText(s.text).width,0)
 let x=(w-width)/2
 ctx.textAlign='left'
 for(const s of segments){ctx.fillStyle=s.color;ctx.fillText(s.text,x,76);x+=ctx.measureText(s.text).width}
 const subtitle=PANEL_SUBTITLES[station.projectId]??''
 ctx.font='600 49px system-ui, sans-serif';ctx.textAlign='center';ctx.fillStyle='#d3dfed'
 ctx.fillText(subtitle,w/2,151,w-450)
 const sw=Math.min(w-450,ctx.measureText(subtitle).width)
 ctx.strokeStyle='#8291a4';ctx.lineWidth=3
 const gap=32,left=w/2-sw/2-gap,right=w/2+sw/2+gap
 ctx.beginPath();ctx.moveTo(Math.max(160,left-180),151);ctx.lineTo(left,151)
 ctx.moveTo(right,151);ctx.lineTo(Math.min(w-160,right+180),151);ctx.stroke()
 const texture=new THREE.CanvasTexture(canvas)
 texture.name='lab-panel-'+station.projectId
 texture.colorSpace=THREE.SRGBColorSpace
 texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter
 texture.generateMipmaps=true
 // Anisotropia melhora a leitura de superfícies vistas obliquamente.
 texture.anisotropy=Math.max(1,Math.min(8,anisotropy||1))
 return texture
}
export function createPanelHousingGeometry(){
 const {width:w,height:h,depth,bevel,corner:c}=PANEL
 const x=w/2,y=h/2
 const shape=new THREE.Shape()
 shape.moveTo(-x+c,-y);shape.lineTo(x-c,-y);shape.lineTo(x,-y+c)
 shape.lineTo(x,y-c);shape.lineTo(x-c,y);shape.lineTo(-x+c,y)
 shape.lineTo(-x,y-c);shape.lineTo(-x,-y+c);shape.closePath()
 // Extrusão de um octógono chanfrado; o bisel capta a luz nas arestas.
 const geometry=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:1})
 geometry.translate(0,0,-depth/2)
 return geometry
}
export function createStationPanel(root,station,{anisotropy=1,makeTexture=createPanelTexture}={}){
 const panel=group(root,0,PANEL.y,PANEL.z)
 panel.name='station-panel-'+station.projectId
 panel.rotation.x=PANEL.tilt
 const housing=new THREE.Mesh(createPanelHousingGeometry(),material(0x263344,.42,.42))
 housing.name='station-panel-housing';panel.add(housing)
 const texture=makeTexture(station,anisotropy)
 const face=new THREE.Mesh(new THREE.PlaneGeometry(PANEL.faceWidth,PANEL.faceHeight),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}))
 face.name='station-panel-face';face.position.z=PANEL.faceZ
 // A face não projeta sombras; o corpo opaco continua selecionável pelo raycaster.
 face.userData.ignorePicking=true;face.userData.noCastShadow=true;panel.add(face)
 // Dois parafusos reais: uma única geometria e draw call para as duas instâncias.
 const screws=new THREE.InstancedMesh(new THREE.CylinderGeometry(.038,.038,.025,12),material(0x8c9aaa,.38,.48),2)
 screws.name='station-panel-screws';screws.userData.ignorePicking=true
 const matrix=new THREE.Matrix4().makeRotationX(Math.PI/2)
 for(const [i,x] of [-1.57,1.57].entries()){matrix.setPosition(x,0,PANEL.faceZ+.01);screws.setMatrixAt(i,matrix)}
 screws.instanceMatrix.needsUpdate=true;screws.computeBoundingSphere();panel.add(screws)
 // Posição da faixa animada em relação à placa inclinada; acima da tinta e dos biséis.
 const scanPlacement={width:3.00,height:.025,position:[0,PANEL.faceHeight/2-.022,PANEL.faceZ+.004]}
 return {root:panel,housing,face,screws,scanPlacement}
}
