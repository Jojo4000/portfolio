// Parâmetros de acabamento, não resultados de benchmarking.
// A identidade usa grafite, metal acetinado, âmbar e violeta.
export const LAB_LOOK = Object.freeze({
  dark: Object.freeze({ background:0x111722, floor:0x202938, top:0x596a7d, metal:0x536276, trim:0x202938, benchEdge:0x8795a7, grid:0x45536a, gridOpacity:0.31, wall:0x283241, wallPanel:0x394659, wallFrame:0x536176, wallInset:0x202b3a, floorBorder:0x68768b, signPlate:0x202c3b, signText:0xd9e4f2, rackShell:0x293443, rackFace:0x46566a, technicalLine:0x65768d, hemisphere:1.22, key:3.0, fill:1.32, luminaireHousing:0x273342, diffuserStrength:1.65, zoneIntensity:Object.freeze([20,17,20]), balancedZone:14 }),
  light: Object.freeze({ background:0xd9e1eb, floor:0xbac6d5, top:0xc9d3df, metal:0x77899c, trim:0x46566a, benchEdge:0xa8b5c5, grid:0x7d8fa7, gridOpacity:0.30, wall:0xaebaca, wallPanel:0xc2cddb, wallFrame:0x8798ad, wallInset:0xd9e1eb, floorBorder:0x718298, signPlate:0xdce5ee, signText:0x293a50, rackShell:0x8698ac, rackFace:0x62758c, technicalLine:0x77899c, hemisphere:1.75, key:2.65, fill:1.08, luminaireHousing:0x748399, diffuserStrength:0.88, zoneIntensity:Object.freeze([11,10,11]), balancedZone:8 }),
})
export const SHADOW = Object.freeze({ size:2048, left:-10, right:10, top:8, bottom:-8, near:0.5, far:32, bias:-0.00015, normalBias:0.035 })
export const getLabLook = theme => LAB_LOOK[theme === 'light' ? 'light' : 'dark']
