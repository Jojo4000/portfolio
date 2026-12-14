// Dimensões em unidades do mundo Three.js, não medições de uma sala real.
// +X direita, +Y altura, +Z frente. A zona frontal fica aberta à câmara.
export const LAB_DIMENSIONS = Object.freeze({
  floor:Object.freeze({width:42,depth:30,height:0.12,y:-0.07,tile:2}),
  bench:Object.freeze({width:13.4,height:0.28,depth:3.55,y:1.12}),
  wall:Object.freeze({width:20,height:5.8,depth:0.25,z:-5.2}),
  side:Object.freeze({width:0.20,height:5.8,depth:4,x:9.9,z:-3.2}),
  panel:Object.freeze({width:3.6,height:3.8,depth:0.12,y:2.9,z:-5.00}),
  bays:Object.freeze([-8,-4,0,4,8]),
  columns:Object.freeze([-9.85,-6,-2,2,6,9.85]),
})
