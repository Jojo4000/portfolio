// Limites de resolução escolhidos para controlar o custo em píxeis.
// Não são benchmarks nem garantias de FPS; o modo automático usa heurísticas.
export const QUALITY = Object.freeze({
  low:Object.freeze({label:'Reduzida',dpr:1,shadow:0,maxPixels:900000,zoneLights:0,surfaceDetail:0,backgroundDetail:0}),
  balanced:Object.freeze({label:'Equilibrada',dpr:1.25,shadow:1024,maxPixels:1600000,zoneLights:1,surfaceDetail:1,backgroundDetail:1}),
  high:Object.freeze({label:'Elevada',dpr:1.5,shadow:2048,maxPixels:2600000,zoneLights:3,surfaceDetail:2,backgroundDetail:2}),
})
export function resolveQuality(mode,width,memory){
  if(Object.hasOwn(QUALITY,mode))return mode
  if(width<600||(Number.isFinite(memory)&&memory<=2))return 'low'
  if(width<1000||(Number.isFinite(memory)&&memory<=4))return 'balanced'
  return 'high'
}
export function renderSettings(mode,{width,height,dpr=1,memory,maxDimension=4096,maxTexture=4096}){
  const level=resolveQuality(mode,width,memory)
  const preset=QUALITY[level]
  const w=Math.max(1,width),h=Math.max(1,height)
  const ratio=Math.min(Math.max(0.1,dpr||1),preset.dpr,Math.sqrt(preset.maxPixels/(w*h)),maxDimension/w,maxDimension/h)
  const shadow=preset.shadow?Math.min(preset.shadow,maxTexture):0
  return {level,ratio,shadow}
}
