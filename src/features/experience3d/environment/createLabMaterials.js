import * as THREE from 'three'
import { material } from '../scene/primitives.js'
import { QUALITY } from '../performance/quality.js'
import { getLabLook } from '../data/labLook.js'

// Texturas procedurais pequenas, repetíveis e determinísticas; sem ficheiros externos.
// Rugosidade é um dado linear (canal verde), não uma cor sRGB.
export const SURFACE_SIZE=128
export const FINISHES=Object.freeze({
  metal:Object.freeze({roughness:.45,metalness:.48}),
  top:Object.freeze({roughness:.42,metalness:.22}),
  trim:Object.freeze({roughness:.72,metalness:.15}),
  edge:Object.freeze({roughness:.36,metalness:.42}),
  floor:Object.freeze({roughness:.85,metalness:.05}),
})
function noise(x,y,seed){
  let n=Math.imul(x+1,374761393)^Math.imul(y+1,668265263)^Math.imul(seed,1274126177)
  n=Math.imul(n^(n>>>13),1274126177)
  return ((n^(n>>>16))>>>0)/4294967295
}
export function createSurfaceTexture(kind){
  const n=SURFACE_SIZE,data=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    // Riscos longitudinais no metal (variação principalmente em V).
    const random=noise(x,y,3)
    const value=kind==='brushed'?Math.round(188+56*noise(0,y,7)+10*random)
      :kind==='composite'?Math.round(208+47*random)
      :Math.round(222+20*noise(Math.floor(x/8),Math.floor(y/8),11)+13*random)
    const i=(y*n+x)*4
    data[i]=data[i+1]=data[i+2]=value;data[i+3]=255
  }
  const texture=new THREE.DataTexture(data,n,n,THREE.RGBAFormat)
  texture.name='lab-surface-'+kind
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping
  texture.magFilter=THREE.LinearFilter
  texture.minFilter=THREE.LinearMipmapLinearFilter
  texture.generateMipmaps=true
  texture.colorSpace=kind==='floor'?THREE.SRGBColorSpace:THREE.NoColorSpace
  texture.repeat.set(...(kind==='floor'?[21,15]:kind==='brushed'?[2,3]:[7,2]))
  texture.needsUpdate=true
  return texture
}
function finish(color,name){
  const f=FINISHES[name]
  const mat=material(color,f.roughness,f.metalness)
  mat.name='lab-finish-'+name
  return mat
}
// Guardamos a referência de propriedade mesmo quando o perfil desliga o mapa.
// disposeScene liberta cada textura única, incluindo mapas temporariamente desligados.
function own(mat,texture){
  mat.userData.ownedTextures=[texture]
  return texture
}
function assignMap(mat,key,texture){
  if(mat[key]!==texture){mat[key]=texture;mat.needsUpdate=true}
}
export function createLabMaterials(){
  const initial=getLabLook('dark')
  const metal=finish(initial.metal,'metal')
  const top=finish(initial.top,'top')
  const trim=finish(initial.trim,'trim')
  const edge=finish(initial.benchEdge,'edge')
  const brush=own(metal,createSurfaceTexture('brushed'))
  const composite=own(top,createSurfaceTexture('composite'))
  function setTheme(look){
    metal.color.setHex(look.metal);top.color.setHex(look.top)
    trim.color.setHex(look.trim);edge.color.setHex(look.benchEdge)
  }
  function setQuality(level){
    const detail=QUALITY[level]?.surfaceDetail??0
    assignMap(top,'roughnessMap',detail>=1?composite:null)
    assignMap(metal,'roughnessMap',detail>=2?brush:null)
  }
  setQuality('high')
  return {metal,top,trim,edge,setTheme,setQuality}
}
export function createFloorFinish(){
  const ground=finish(getLabLook('dark').floor,'floor')
  const grain=own(ground,createSurfaceTexture('floor'))
  function setTheme(look){ground.color.setHex(look.floor)}
  function setQuality(level){assignMap(ground,'map',(QUALITY[level]?.surfaceDetail??0)>=2?grain:null)}
  setQuality('high')
  return {material:ground,setTheme,setQuality}
}
